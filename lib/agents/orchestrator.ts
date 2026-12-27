/**
 * Multi-agent orchestration (v0.2)
 *
 * Simple, production-shaped router:
 * - Single legend (default)
 * - Explicit handoff
 * - Council mode (multiple legends answer, synthesizer merges)
 */

import { getLegend, LEGEND_LIST, type LegendId } from "./legends";
import { logEvent } from "@/lib/observability/logger";

export type OrchestrationMode = "single" | "council" | "route";

export interface OrchestrationRequest {
  userMessage: string;
  preferredLegendId?: string;
  mode?: OrchestrationMode;
}

export interface OrchestrationPlan {
  mode: OrchestrationMode;
  primaryLegendId: LegendId;
  secondaryLegendIds: LegendId[];
  reason: string;
}

/** Heuristic router — replace with a small LLM classifier in production */
export function planOrchestration(req: OrchestrationRequest): OrchestrationPlan {
  const msg = req.userMessage.toLowerCase();
  const preferred = (req.preferredLegendId as LegendId) || "ada";

  if (req.mode === "council") {
    logEvent({ type: "orchestration", meta: { mode: "council" } });
    return {
      mode: "council",
      primaryLegendId: preferred,
      secondaryLegendIds: LEGEND_LIST.filter((l) => l.id !== preferred)
        .slice(0, 2)
        .map((l) => l.id),
      reason: "User requested council mode",
    };
  }

  // Simple keyword routing
  if (msg.includes("physics") || msg.includes("quantum") || msg.includes("explain simply")) {
    return {
      mode: "single",
      primaryLegendId: "feynman",
      secondaryLegendIds: [],
      reason: "Physics / clear explanation keywords",
    };
  }
  if (msg.includes("energy") || msg.includes("wireless") || msg.includes("electric")) {
    return {
      mode: "single",
      primaryLegendId: "tesla",
      secondaryLegendIds: [],
      reason: "Energy / systems keywords",
    };
  }
  if (msg.includes("art") || msg.includes("draw") || msg.includes("anatomy") || msg.includes("invention")) {
    return {
      mode: "single",
      primaryLegendId: "da-vinci",
      secondaryLegendIds: [],
      reason: "Creative / observation keywords",
    };
  }
  if (msg.includes("philosophy") || msg.includes("reason") || msg.includes("geometry") || msg.includes("ethics")) {
    return {
      mode: "single",
      primaryLegendId: "hypatia",
      secondaryLegendIds: [],
      reason: "Reason / philosophy keywords",
    };
  }
  if (msg.includes("algorithm") || msg.includes("code") || msg.includes("program") || msg.includes("compute")) {
    return {
      mode: "single",
      primaryLegendId: "ada",
      secondaryLegendIds: [],
      reason: "Computation keywords",
    };
  }

  return {
    mode: "single",
    primaryLegendId: preferred,
    secondaryLegendIds: [],
    reason: "User preferred or default legend",
  };
}

export function getLegendForPlan(plan: OrchestrationPlan) {
  return getLegend(plan.primaryLegendId);
}
