import { z } from "zod";
import { LEGEND_LIST, type Legend } from "@/lib/agents/legends";

/**
 * Character registry API.
 * Built-in legends are immutable; custom legends live in memory for v0.2
 * (swap to Postgres later).
 */

const customLegends: Legend[] = [];

const createSchema = z.object({
  name: z.string().min(2).max(80),
  title: z.string().min(2).max(120),
  era: z.string().max(60).default("2026"),
  tagline: z.string().max(160).default(""),
  description: z.string().max(500).default(""),
  systemPrompt: z.string().min(20).max(4000),
  temperature: z.number().min(0).max(1).default(0.6),
  color: z.string().default("#8b5cf6"),
  avatarEmoji: z.string().default("✨"),
});

export async function GET() {
  return Response.json({
    builtIn: LEGEND_LIST,
    custom: customLegends,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = createSchema.parse(body);

    const id = `custom_${Date.now().toString(36)}` as Legend["id"];
    const legend: Legend = {
      id,
      name: data.name,
      title: data.title,
      era: data.era,
      tagline: data.tagline,
      description: data.description,
      systemPrompt: data.systemPrompt,
      temperature: data.temperature,
      color: data.color,
      avatarEmoji: data.avatarEmoji,
    };

    customLegends.push(legend);
    return Response.json(legend, { status: 201 });
  } catch (error) {
    return Response.json(
      {
        error: "Invalid legend",
        details: error instanceof Error ? error.message : "Unknown",
      },
      { status: 400 }
    );
  }
}
