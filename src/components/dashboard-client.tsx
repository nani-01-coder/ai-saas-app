"use client";

import { useMemo, useState } from "react";

type PromptRecord = {
  id: string;
  prompt: string;
  response: string;
  model?: string | null;
  tokensIn?: number | null;
  tokensOut?: number | null;
  createdAt: string;
};

export function DashboardClient({ initial }: { initial: PromptRecord[] }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<PromptRecord[]>(initial);

  const remaining = useMemo(() => 8000 - prompt.length, [prompt.length]);

  async function onGenerate() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok) {
        setError(j?.error || "Request failed");
        return;
      }
      setPrompt("");
      setItems((prev) => [j.record, ...prev]);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Network error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Generate</h2>
          <div className="text-xs text-zinc-500">{remaining} chars left</div>
        </div>
        <textarea
          className="mt-3 w-full min-h-[120px] px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent"
          placeholder="Ask for text, code, ideas…"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          maxLength={8000}
        />
        <div className="mt-3 flex items-center gap-3">
          <button
            className="px-4 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 disabled:opacity-60"
            disabled={loading || prompt.trim().length === 0}
            onClick={onGenerate}
            type="button"
          >
            {loading ? "Generating…" : "Generate"}
          </button>
          {error ? <div className="text-sm text-red-600">{error}</div> : null}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">History</h2>
        {items.length === 0 ? (
          <div className="text-sm text-zinc-600 dark:text-zinc-300">No history yet.</div>
        ) : (
          <div className="space-y-3">
            {items.map((it) => (
              <article
                key={it.id}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4"
              >
                <div className="text-xs text-zinc-500 flex flex-wrap gap-2">
                  <span>{new Date(it.createdAt).toLocaleString()}</span>
                  {it.model ? <span>model: {it.model}</span> : null}
                  {it.tokensIn != null || it.tokensOut != null ? (
                    <span>
                      tokens: {it.tokensIn ?? "-"}/{it.tokensOut ?? "-"}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 font-medium">Prompt</h3>
                <pre className="mt-1 whitespace-pre-wrap text-sm bg-zinc-50 dark:bg-zinc-900/40 p-3 rounded-md overflow-auto">
                  {it.prompt}
                </pre>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="font-medium">Response</h3>
                  <button
                    className="text-sm underline"
                    type="button"
                    onClick={() => navigator.clipboard.writeText(it.response)}
                  >
                    Copy
                  </button>
                </div>
                <pre className="mt-1 whitespace-pre-wrap text-sm bg-zinc-50 dark:bg-zinc-900/40 p-3 rounded-md overflow-auto">
                  {it.response}
                </pre>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
