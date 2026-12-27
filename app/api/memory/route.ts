import { z } from "zod";
import { memoryStore } from "@/lib/memory/store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const threadId = searchParams.get("threadId");

  if (threadId) {
    const thread = await memoryStore.getThread(threadId);
    if (!thread) {
      return Response.json({ error: "Thread not found" }, { status: 404 });
    }
    return Response.json(thread);
  }

  const threads = await memoryStore.listThreads(30);
  return Response.json({ threads });
}

export async function POST(req: Request) {
  const body = await req.json();
  const schema = z.object({
    legendId: z.string(),
    title: z.string().optional(),
  });
  const { legendId, title } = schema.parse(body);
  const thread = await memoryStore.createThread(legendId, title);
  return Response.json(thread, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const threadId = searchParams.get("threadId");
  if (!threadId) {
    return Response.json({ error: "threadId required" }, { status: 400 });
  }
  await memoryStore.deleteThread(threadId);
  return Response.json({ ok: true });
}
