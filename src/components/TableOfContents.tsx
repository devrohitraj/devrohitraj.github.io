import type { Heading } from "@/lib/content";

interface TableOfContentsProps {
  headings: Heading[];
  className?: string;
}

export default function TableOfContents({
  headings,
  className = "hidden xl:block xl:sticky xl:top-24 self-start",
}: TableOfContentsProps) {
  if (headings.length === 0) return null;

  return (
    <aside className={className}>
      <div className="glass-card p-5">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-text-muted)] mb-4">
          On this page
        </p>
        <nav aria-label="Table of contents">
          <ul className="space-y-2">
            {headings.map((heading) => (
              <li
                key={heading.id}
                className={heading.level === 3 ? "ml-4" : undefined}
              >
                <a
                  href={`#${heading.id}`}
                  className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
