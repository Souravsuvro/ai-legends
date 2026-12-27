import { streamText } from "ai";
import { z } from "zod";
import { getLegend } from "@/lib/agents/legends";
import { planOrchestration } from "@/lib/agents/orchestrator";
import { getDefaultModel } from "@/lib/ai/provider";
import { coreTools } from "@/lib/tools";
import { logEvent, startTimer } from "@/lib/observability/logger";
import { memoryStore } from "@/lib/memory/store";

export const maxDuration = 60;

const bodySchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system"]),
      content: z.string(),
    })
  ),
  legendId: z.string().optional().default("ada"),
  threadId: z.string().optional(),
  mode: z.enum(["single", "council", "route"]).optional().default("single"),
  enableTools: z.boolean().optional().default(true),
});

export async function POST(req: Request) {
  const timer = startTimer();
  let legendId = "ada";
  let threadId: string | undefined;

  try {
    const json = await req.json();
    const body = bodySchema.parse(json);
    legendId = body.legendId;
    threadId = body.threadId;

    const lastUser = [...body.messages].reverse().find((m) => m.role === "user");
    const plan = planOrchestration({
      userMessage: lastUser?.content ?? "",
      preferredLegendId: body.legendId,
      mode: body.mode,
    });

    const legend = getLegend(plan.primaryLegendId);
    legendId = legend.id;
    const model = getDefaultModel();

    logEvent({
      type: "chat.start",
      legendId: legend.id,
      threadId,
      meta: { mode: plan.mode, reason: plan.reason },
    });

    // Optional persistence
    if (threadId) {
      try {
        await memoryStore.appendMessage(threadId, {
          role: "user",
          content: lastUser?.content ?? "",
          legendId: legend.id,
        });
      } catch {
        // Thread may not exist yet — non-fatal in v0.2
      }
    }

    const tools = body.enableTools
      ? {
          knowledgeLookup: coreTools.knowledgeLookup,
          calculate: coreTools.calculate,
          eraContext: coreTools.eraContext,
        }
      : undefined;

    const result = streamText({
      model,
      system: legend.systemPrompt,
      messages: body.messages,
      temperature: legend.temperature,
      maxTokens: 2048,
      tools,
      maxSteps: body.enableTools ? 4 : 1,
      onFinish: async ({ text, usage }) => {
        const durationMs = timer();
        logEvent({
          type: "chat.end",
          legendId: legend.id,
          threadId,
          durationMs,
          meta: {
            promptTokens: usage?.promptTokens ?? 0,
            completionTokens: usage?.completionTokens ?? 0,
          },
        });

        if (threadId && text) {
          try {
            await memoryStore.appendMessage(threadId, {
              role: "assistant",
              content: text,
              legendId: legend.id,
            });
          } catch {
            // ignore
          }
        }
      },
    });

    return result.toDataStreamResponse();
  } catch (error) {
    logEvent({
      type: "error",
      legendId,
      threadId,
      durationMs: timer(),
      errorMessage: error instanceof Error ? error.message : "Unknown",
    });
    console.error("[ai-legends/chat]", error);
    return new Response(
      JSON.stringify({
        error: "Failed to generate response",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
