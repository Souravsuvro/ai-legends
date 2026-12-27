"use client";

import { useState } from "react";
import Link from "next/link";

export default function CreateLegendPage() {
  const [form, setForm] = useState({
    name: "",
    title: "",
    era: "2026",
    tagline: "",
    description: "",
    systemPrompt: "",
    temperature: 0.6,
    color: "#8b5cf6",
    avatarEmoji: "✨",
  });
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [createdId, setCreatedId] = useState<string | null>(null);

  const update = (key: string, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    try {
      const res = await fetch("/api/legends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setCreatedId(data.id);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-dvh bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-4 py-4">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200">
            ← Back to chat
          </Link>
          <h1 className="text-lg font-semibold">Create a Legend</h1>
          <div className="w-20" />
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-8">
        <p className="mb-6 text-sm text-zinc-400">
          Define a custom legendary persona. System prompt drives behaviour.
          Tools and memory attach automatically in the chat runtime.
        </p>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-zinc-400">Name</span>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
                placeholder="Marie Curie"
              />
            </label>
            <label className="block text-sm">
              <span className="text-zinc-400">Title</span>
              <input
                required
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
                placeholder="Pioneer of Radioactivity"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="text-zinc-400">Era</span>
              <input
                value={form.era}
                onChange={(e) => update("era", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="text-zinc-400">Emoji</span>
              <input
                value={form.avatarEmoji}
                onChange={(e) => update("avatarEmoji", e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="text-zinc-400">Color</span>
              <input
                type="color"
                value={form.color}
                onChange={(e) => update("color", e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="text-zinc-400">Tagline</span>
            <input
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              placeholder="Nothing in life is to be feared…"
            />
          </label>

          <label className="block text-sm">
            <span className="text-zinc-400">Short description</span>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={2}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
            />
          </label>

          <label className="block text-sm">
            <span className="text-zinc-400">System prompt (core behaviour)</span>
            <textarea
              required
              value={form.systemPrompt}
              onChange={(e) => update("systemPrompt", e.target.value)}
              rows={8}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono text-xs"
              placeholder="You are … Core traits: … When answering: …"
            />
          </label>

          <label className="block text-sm">
            <span className="text-zinc-400">Temperature ({form.temperature})</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={form.temperature}
              onChange={(e) => update("temperature", Number(e.target.value))}
              className="mt-2 w-full"
            />
          </label>

          <button
            type="submit"
            disabled={status === "saving"}
            className="w-full rounded-xl bg-violet-600 py-3 font-medium text-white hover:bg-violet-500 disabled:opacity-50"
          >
            {status === "saving" ? "Creating…" : "Create Legend"}
          </button>

          {status === "done" && (
            <p className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400">
              Legend created{createdId ? ` (${createdId})` : ""}. Return to chat
              and select it once the selector is wired to custom legends.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              Failed to create. Check the system prompt length and try again.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
