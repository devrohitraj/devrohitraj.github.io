import type { Metadata } from "next";
import SearchExperience from "@/components/SearchExperience";
import { getAllPosts } from "@/lib/mdx";
import { getSearchDocuments } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search across blog posts, projects, and research notes on Rohit Raj's AI engineering site.",
};

export default function SearchPage() {
  const posts = getAllPosts().map((post) => ({
    id: `post:${post.slug}`,
    type: "Post" as const,
    title: post.title,
    description: post.description,
    href: `/blog/${post.slug}`,
    keywords: [post.category, ...post.tags],
  }));

  const documents = [...posts, ...getSearchDocuments()];

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4">
          Discoverability
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
          Search the <span className="gradient-text">Site</span>
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
          Search across long-form posts, project case studies, and research directions without
          leaving the site or relying on an external index.
        </p>
      </div>

      <SearchExperience documents={documents} />
    </section>
  );
}
