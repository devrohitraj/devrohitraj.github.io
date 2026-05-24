"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { SearchDocument } from "@/lib/site-data";

interface SearchExperienceProps {
  documents: SearchDocument[];
}

function scoreDocument(document: SearchDocument, query: string): number {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return 0;

  const title = document.title.toLowerCase();
  const description = document.description.toLowerCase();
  const keywords = document.keywords.join(" ").toLowerCase();

  let score = 0;

  if (title.includes(normalizedQuery)) score += 5;
  if (description.includes(normalizedQuery)) score += 3;
  if (keywords.includes(normalizedQuery)) score += 2;

  return score;
}

export default function SearchExperience({
  documents,
}: SearchExperienceProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const normalizedQuery = deferredQuery.trim();
    if (!normalizedQuery) return [];

    return documents
      .map((document) => ({
        ...document,
        score: scoreDocument(document, normalizedQuery),
      }))
      .filter((document) => document.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  }, [deferredQuery, documents]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass-card p-6 md:p-8 mb-8">
        <label
          htmlFor="site-search"
          className="block text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-3"
        >
          Search posts, projects, and research
        </label>
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try: evaluation, rag, agents, infrastructure..."
          className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 text-[var(--color-text-primary)] outline-none transition-colors focus:border-[var(--color-border-hover)]"
        />
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          Designed for quick discovery without adding a heavy search service.
        </p>
      </div>

      {!deferredQuery.trim() ? (
        <div className="glass-card p-10 text-center">
          <p className="text-lg text-[var(--color-text-secondary)]">
            Start typing to search across the site.
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-lg text-[var(--color-text-secondary)]">
            No matches found for “{deferredQuery}”.
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Try broader terms like LLM, RAG, evaluation, agents, or ML.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {results.map((result) => (
            <Link
              key={result.id}
              href={result.href}
              className="glass-card glow-border p-6 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2 flex-wrap mb-3">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                  {result.type}
                </span>
                {result.keywords.slice(0, 3).map((keyword) => (
                  <span
                    key={keyword}
                    className="text-xs px-2 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
              <h2 className="text-xl font-semibold mb-2 text-[var(--color-text-primary)]">
                {result.title}
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {result.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
