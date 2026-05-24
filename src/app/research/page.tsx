import type { Metadata } from "next";
import Link from "next/link";
import { researchItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research notes, lab directions, benchmark ideas, and forward-looking experiments on LLM systems, agents, retrieval, and AI infrastructure.",
};

export default function ResearchPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
            Ongoing Depth
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Research & <span className="gradient-text">Labs</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            This is where production engineering meets active exploration. The goal is to keep a
            visible record of evaluation frameworks, benchmark notes, agent-system design
            questions, and experiments worth turning into future posts or prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchItems.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="glass-card glow-border p-6 scroll-mt-28"
            >
              <div className="flex items-center gap-2 flex-wrap mb-4">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                  {item.format}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]">
                  {item.status}
                </span>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight mb-3">
                {item.title}
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                {item.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {item.focus.map((topic) => (
                  <span
                    key={topic}
                    className="text-xs px-2.5 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {item.href ? (
                <Link
                  href={item.href}
                  className="inline-flex text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
                >
                  Open related writing →
                </Link>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-6">
          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold mb-4">
              What belongs here next
            </h2>
            <div className="space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Short benchmark notes comparing retrieval strategies, prompt orchestration patterns,
                and evaluation scorecards for real task families.
              </p>
              <p>
                Sanitized experiment write-ups that show how ideas move from research curiosity to
                production-ready system design.
              </p>
              <p>
                Compact lab entries that make ongoing work visible even when a topic does not yet
                justify a full long-form post.
              </p>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold mb-4">
              Best next steps
            </h2>
            <div className="flex flex-col gap-3">
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-[var(--radius-button)] bg-[var(--color-accent-primary)] text-white text-sm font-medium hover:brightness-110 transition-all text-center"
              >
                View Case Studies
              </Link>
              <Link
                href="/blog"
                className="px-5 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] transition-all text-center"
              >
                Read Published Posts
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
