import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { getFeaturedProjects, researchItems } from "@/lib/site-data";

const focusAreas = [
  {
    title: "LLM Systems",
    description: "Production architectures, evaluation patterns, and deployment tradeoffs for enterprise LLM products.",
    icon: "🧠",
    gradient: "from-indigo-500/10 to-purple-500/10",
  },
  {
    title: "Agentic Workflows",
    description: "Tool-use orchestration, workflow automation, and guardrail design for real operating environments.",
    icon: "🤖",
    gradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    title: "RAG & Retrieval",
    description: "Retrieval quality, semantic search, reranking, and context engineering for trustworthy answers.",
    icon: "🔍",
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
  {
    title: "ML Infrastructure",
    description: "Model delivery, evaluation loops, and practical infrastructure for scalable AI systems.",
    icon: "⚙️",
    gradient: "from-amber-500/10 to-orange-500/10",
  },
];

export default function HomePage() {
  const allPosts = getAllPosts();
  const posts = allPosts.slice(0, 3);
  const featuredProjects = getFeaturedProjects(3);
  const featuredResearch = researchItems.slice(0, 3);
  const proofPoints = [
    { label: "Years building ML systems", value: "10+" },
    { label: "Industries", value: "3" },
    { label: "Published deep dives", value: `${allPosts.length}` },
  ];

  return (
    <>
      <section className="gradient-mesh relative min-h-[90vh] flex items-center justify-center">
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <div className="fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-bg-card)] border border-[var(--color-border)] mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-[var(--color-text-muted)] tracking-wide">
                Building AI systems in regulated environments
              </span>
            </div>

            <h1 className="fade-in fade-in-delay-1 text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-6">
              Rohit Raj builds
              <span className="gradient-text"> LLM systems </span>
              that survive contact with production.
            </h1>

            <p className="fade-in fade-in-delay-2 text-lg md:text-xl text-[var(--color-text-secondary)] max-w-3xl mb-10 leading-relaxed">
              Senior AI Engineer focused on agentic workflows, retrieval-heavy systems, and
              machine learning infrastructure. This site is where I document what I build, how I
              think, and the tradeoffs behind production AI in high-stakes domains.
            </p>

            <div className="fade-in fade-in-delay-3 flex items-center gap-4 flex-wrap mb-10">
              <Link
                href="/projects"
                className="px-6 py-3 rounded-[var(--radius-button)] bg-[var(--color-accent-primary)] text-white text-sm font-medium hover:brightness-110 transition-all duration-200 shadow-lg shadow-indigo-500/20"
              >
                View Projects
              </Link>
              <a
                href="/files/Rohit_Resume.pdf"
                className="px-6 py-3 rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text-secondary)] text-sm font-medium hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] transition-all duration-200"
              >
                Download Resume
              </a>
              <a
                href="mailto:devrohitraj@gmail.com"
                className="px-6 py-3 rounded-[var(--radius-button)] border border-transparent text-[var(--color-text-accent)] text-sm font-medium hover:text-[var(--color-accent-secondary)] transition-colors duration-200"
              >
                Get in Touch
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {proofPoints.map((item, index) => (
                <div
                  key={item.label}
                  className={`glass-card p-5 fade-in fade-in-delay-${Math.min(index + 2, 6)}`}
                >
                  <p className="text-3xl font-bold text-[var(--color-text-primary)] mb-1">
                    {item.value}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-[var(--color-border)] flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-[var(--color-accent-primary)] animate-pulse" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
                Featured Work
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                Case studies that show how the work actually gets done.
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Less generic portfolio polish, more architecture, constraints, and outcomes.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
            >
              View all projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects#${project.slug}`}
                className="glass-card glow-border p-6 flex flex-col"
              >
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                    {project.category}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {project.timeframe}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[var(--color-text-primary)]">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1">
                  {project.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[var(--color-bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Focus <span className="gradient-text">Areas</span>
            </h2>
            <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
              Depth across the AI stack, with a bias toward systems that need to be trusted,
              evaluated, and operated over time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {focusAreas.map((item, index) => (
              <div
                key={item.title}
                className={`glass-card glow-border p-6 fade-in fade-in-delay-${Math.min(index + 1, 6)}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12 gap-4 flex-wrap">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
                  Latest Writing
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                  Recent <span className="gradient-text">Posts</span>
                </h2>
                <p className="text-[var(--color-text-muted)]">
                  Long-form writing on AI engineering, LLM systems, and operating tradeoffs.
                </p>
              </div>
              <Link
                href="/blog"
                className="text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
              >
                View all posts →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="glass-card glow-border p-6 flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-[var(--color-text-primary)] leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                    <time>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 px-6 gradient-mesh">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
                Active Research
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                Labs, notes, and experiments that push beyond finished blog posts.
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                A visible workspace for ongoing evaluation ideas, benchmark notes, and prototype
                directions.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="/research"
                className="px-5 py-2.5 rounded-[var(--radius-button)] bg-[var(--color-accent-primary)] text-white text-sm font-medium hover:brightness-110 transition-all"
              >
                Explore Research
              </Link>
              <Link
                href="/search"
                className="px-5 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] transition-all"
              >
                Search Everything
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredResearch.map((item) => (
              <Link
                key={item.slug}
                href={item.href ?? `/research#${item.slug}`}
                className="glass-card p-6 border border-[var(--color-border)] hover:border-[var(--color-border-hover)] transition-all duration-300"
              >
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                    {item.format}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]">
                    {item.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-4 leading-relaxed">
                  {item.summary}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {item.focus.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs px-2 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
