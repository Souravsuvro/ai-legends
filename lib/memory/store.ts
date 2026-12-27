/**
 * AI Legends — Memory layer (v0.2)
 *
 * Interface is production-ready for Postgres / Redis / Neon.
 * Default implementation is in-memory + optional local file for local dev.
 * Swap the implementation without touching agents or routes.
 */

export interface MessageRecord {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  legendId?: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface Thread {
  id: string;
  title: string;
  legendId: string;
  messages: MessageRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface MemoryStore {
  getThread(threadId: string): Promise<Thread | null>;
  createThread(legendId: string, title?: string): Promise<Thread>;
  appendMessage(threadId: string, message: Omit<MessageRecord, "id" | "createdAt">): Promise<MessageRecord>;
  listThreads(limit?: number): Promise<Thread[]>;
  deleteThread(threadId: string): Promise<void>;
}

/** Simple in-memory store — replace with Redis / Postgres adapter in production */
class InMemoryStore implements MemoryStore {
  private threads = new Map<string, Thread>();

  async getThread(threadId: string): Promise<Thread | null> {
    return this.threads.get(threadId) ?? null;
  }

  async createThread(legendId: string, title = "New conversation"): Promise<Thread> {
    const id = `thread_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const now = new Date().toISOString();
    const thread: Thread = {
      id,
      title,
      legendId,
      messages: [],
      createdAt: now,
      updatedAt: now,
    };
    this.threads.set(id, thread);
    return thread;
  }

  async appendMessage(
    threadId: string,
    message: Omit<MessageRecord, "id" | "createdAt">
  ): Promise<MessageRecord> {
    const thread = this.threads.get(threadId);
    if (!thread) throw new Error(`Thread ${threadId} not found`);

    const record: MessageRecord = {
      ...message,
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
    };
    thread.messages.push(record);
    thread.updatedAt = record.createdAt;
    return record;
  }

  async listThreads(limit = 20): Promise<Thread[]> {
    return Array.from(this.threads.values())
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, limit);
  }

  async deleteThread(threadId: string): Promise<void> {
    this.threads.delete(threadId);
  }
}

/** Singleton for server runtime. In production inject Redis/Postgres. */
export const memoryStore: MemoryStore = new InMemoryStore();

/**
 * Production swap example (document only):
 *
 * // lib/memory/postgres.ts
 * // Use Prisma / Drizzle + Neon or Supabase
 * // export const memoryStore = new PostgresMemoryStore(prisma);
 */
