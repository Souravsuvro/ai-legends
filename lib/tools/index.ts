/**
 * AI Legends — Shared tools (v0.2)
 * Production pattern: Zod-typed tools, side-effect isolation, activeTools per legend.
 */

import { tool } from "ai";
import { z } from "zod";

/** Knowledge lookup (read-only, safe) */
export const knowledgeLookup = tool({
  description:
    "Look up a short factual or historical note about a concept, person, invention, or scientific principle. Use for grounding answers.",
  parameters: z.object({
    query: z.string().describe("The topic or question to look up"),
  }),
  execute: async ({ query }) => {
    // Placeholder: in production this hits a RAG / vector store or search API.
    // Keep deterministic and side-effect free for v0.2.
    return {
      query,
      note: `Knowledge base stub for "${query}". Wire a real RAG or search provider in production.`,
      confidence: 0.6,
    };
  },
});

/** Structured insight generator helper (used with generateObject patterns) */
export const insightSchema = z.object({
  summary: z.string().describe("One-paragraph summary"),
  keyPoints: z.array(z.string()).min(1).max(6).describe("Bullet key points"),
  recommendation: z.string().optional().describe("Optional next action or recommendation"),
  confidence: z.number().min(0).max(1).optional(),
});

/** Simple calculator / unit helper (safe, pure) */
export const calculate = tool({
  description: "Perform a simple numerical calculation or unit conversion description.",
  parameters: z.object({
    expression: z.string().describe("Mathematical expression or conversion request"),
  }),
  execute: async ({ expression }) => {
    // Intentionally limited — never eval arbitrary code in production.
    return {
      expression,
      result: "Use a proper math library (mathjs) in production. Expression received.",
      warning: "This is a stub. Replace with a safe evaluator.",
    };
  },
});

/** Time / era context tool for historical legends */
export const eraContext = tool({
  description: "Get a short historical context for a year or era relevant to the legend.",
  parameters: z.object({
    yearOrEra: z.string().describe("Year or era label, e.g. 1843 or Renaissance"),
  }),
  execute: async ({ yearOrEra }) => {
    return {
      yearOrEra,
      context: `Historical context stub for ${yearOrEra}. Connect to a timeline / knowledge service in production.`,
    };
  },
});

export const coreTools = {
  knowledgeLookup,
  calculate,
  eraContext,
};

export type CoreToolName = keyof typeof coreTools;
