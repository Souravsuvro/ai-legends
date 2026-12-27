/**
 * AI Legends — Observability hooks (v0.2)
 *
 * Structured run logging ready for OpenTelemetry, LangSmith, Vercel Analytics.
 * Never log secrets. Keep payload small and queryable.
 */

export type RunEvent = {
  type: "chat.start" | "chat.end" | "tool.call" | "tool.result" | "error" | "orchestration";
  timestamp: string;
  legendId?: string;
  threadId?: string;
  durationMs?: number;
  toolName?: string;
  errorMessage?: string;
  meta?: Record<string, string | number | boolean | null>;
};

const buffer: RunEvent[] = [];
const MAX_BUFFER = 500;

export function logEvent(event: Omit<RunEvent, "timestamp"> & { timestamp?: string }) {
  const full: RunEvent = {
    ...event,
    timestamp: event.timestamp ?? new Date().toISOString(),
  };
  buffer.push(full);
  if (buffer.length > MAX_BUFFER) buffer.shift();

  // Console in development; in production send to OTEL / LangSmith / Axiom
  if (process.env.NODE_ENV !== "production") {
    console.info("[ai-legends]", JSON.stringify(full));
  }

  // Hook for future exporters
  if (typeof process !== "undefined" && process.env.AI_LEGENDS_OTEL === "1") {
    // Placeholder: export to OpenTelemetry
  }
}

export function getRecentEvents(limit = 50): RunEvent[] {
  return buffer.slice(-limit);
}

export function startTimer() {
  const start = Date.now();
  return () => Date.now() - start;
}
