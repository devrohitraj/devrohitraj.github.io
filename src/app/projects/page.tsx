import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI, LLM, and machine learning case studies from Rohit Raj covering enterprise AI, applied ML, and knowledge systems.",
};

export default function ProjectsPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
            Proof of Work
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Projects & <span className="gradient-text">Case Studies</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            A focused view of the kinds of AI systems I build: enterprise LLM workflows,
            applied machine learning, and pragmatic knowledge systems. These entries emphasize
            problem framing, constraints, architecture, and measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className="glass-card glow-border p-8 md:p-10 scroll-mt-28"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 flex-wrap mb-3">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                      {project.category}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]">
                      {project.timeframe}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                    {project.title}
                  </h2>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 min-w-56">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-text-muted)] mb-2">
                    Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-2.5 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                    Problem
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="glass-card p-6">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                    Constraints
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                    {project.constraints.map((constraint) => (
                      <li key={constraint}>{constraint}</li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-6">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                    Architecture
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                    {project.architecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-6">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                    Impact
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                    {project.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.confidentialityNote ? (
                <p className="mt-6 text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {project.confidentialityNote}
                </p>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-16 glass-card p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold mb-2">
              Want the narrative behind the systems?
            </h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              The blog and research surface expand on the design choices, operating tradeoffs, and
              evaluation mindset behind this work.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/blog"
              className="px-5 py-2.5 rounded-[var(--radius-button)] bg-[var(--color-accent-primary)] text-white text-sm font-medium hover:brightness-110 transition-all"
            >
              Read the Blog
            </Link>
            <Link
              href="/research"
              className="px-5 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] transition-all"
            >
              Explore Research
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
