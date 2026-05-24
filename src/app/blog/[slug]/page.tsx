import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import CodeBlock from "@/components/CodeBlock";
import ReadingProgress from "@/components/ReadingProgress";
import TableOfContents from "@/components/TableOfContents";
import { getAllPosts, getAllSlugs, getPostBySlug } from "@/lib/mdx";
import {
  extractHeadings,
  getAdjacentPosts,
  getRelatedPosts,
  slugify,
} from "@/lib/content";

const siteUrl = "https://devrohitraj.github.io";

function extractText(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return extractText(child.props.children);
      return "";
    })
    .join("")
    .trim();
}

function createHeading(
  tag: "h1" | "h2" | "h3",
  className: string
) {
  return function HeadingComponent({
    children,
    ...props
  }: ComponentPropsWithoutRef<"h2">) {
    const text = extractText(children);
    const id = slugify(text);
    const Tag = tag;

    return (
      <Tag id={id} className={`${className} group scroll-mt-24`} {...props}>
        {children}
        {tag !== "h1" ? (
          <a
            href={`#${id}`}
            aria-label={`Link to ${text}`}
            className="ml-2 text-[var(--color-text-muted)] opacity-0 transition-opacity group-hover:opacity-100"
          >
            #
          </a>
        ) : null}
      </Tag>
    );
  };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    authors: [{ name: "Rohit Raj" }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteUrl}/blog/${slug}`,
      publishedTime: post.date,
      tags: post.tags,
      images: [
        {
          url: "/images/header-background.jpg",
          width: 1600,
          height: 900,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/images/header-background.jpg"],
    },
  };
}

const mdxComponents = {
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <CodeBlock {...props}>{props.children}</CodeBlock>
  ),
  h1: createHeading(
    "h1",
    "text-3xl font-bold mt-10 mb-4 text-[var(--color-text-primary)]"
  ),
  h2: createHeading(
    "h2",
    "text-2xl font-bold mt-8 mb-3 text-[var(--color-text-primary)]"
  ),
  h3: createHeading(
    "h3",
    "text-xl font-semibold mt-6 mb-2 text-[var(--color-text-primary)]"
  ),
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentPost = allPosts.find((entry) => entry.slug === slug) ?? post;
  const headings = extractHeadings(post.content);
  const relatedPosts = getRelatedPosts(allPosts, currentPost, 3);
  const { previous, next } = getAdjacentPosts(allPosts, slug);
  const recommendedPost = next ?? relatedPosts[0] ?? previous;

  return (
    <>
      <ReadingProgress />
      <article className="py-24 px-6">
        <div className="max-w-6xl mx-auto xl:grid xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-10">
          <TableOfContents headings={headings} />

          <div className="max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors mb-10"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              Back to Blog
            </Link>

            <header className="mb-12">
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                  {post.category}
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-4 text-[var(--color-text-primary)]">
                {post.title}
              </h1>

              <p className="text-lg text-[var(--color-text-muted)] mb-8 leading-relaxed">
                {post.description}
              </p>

              <div className="glass-card p-5 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/images/profilepic.jpg"
                      alt="Rohit Raj"
                      width={56}
                      height={56}
                      className="rounded-full border border-[var(--color-border)] object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[var(--color-text-primary)]">
                        Rohit Raj
                      </p>
                      <p className="text-sm text-[var(--color-text-muted)]">
                        Senior AI Engineer focused on LLM systems, RAG, and AI infrastructure
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)] flex-wrap">
                    <time>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                    <span>·</span>
                    <span>{post.readingTime}</span>
                    <span>·</span>
                    <a
                      href={`${siteUrl}/blog/${slug}`}
                      className="hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      Canonical link
                    </a>
                  </div>
                </div>
              </div>
            </header>

            {headings.length > 0 ? (
              <div className="xl:hidden mb-8">
                <TableOfContents headings={headings} className="" />
              </div>
            ) : null}

            <div className="prose-dark">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkMath, remarkGfm],
                    rehypePlugins: [
                      rehypeKatex,
                      [
                        rehypePrettyCode,
                        {
                          theme: "github-dark-dimmed",
                          keepBackground: true,
                        },
                      ],
                    ],
                  },
                }}
              />
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-3 text-[var(--color-text-primary)]">
                  About the author
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  Rohit Raj writes about the realities of production AI: evaluation, retrieval,
                  agent workflows, and the design tradeoffs required in high-stakes systems.
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <Link
                    href="/projects"
                    className="text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
                  >
                    View case studies →
                  </Link>
                  <Link
                    href="/research"
                    className="text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
                  >
                    Explore research →
                  </Link>
                </div>
              </div>

              {recommendedPost ? (
                <Link href={`/blog/${recommendedPost.slug}`} className="glass-card glow-border p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-3">
                    Recommended next read
                  </p>
                  <h2 className="text-xl font-semibold mb-2 text-[var(--color-text-primary)]">
                    {recommendedPost.title}
                  </h2>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                    {recommendedPost.description}
                  </p>
                  <span className="text-sm text-[var(--color-text-accent)]">
                    Continue reading →
                  </span>
                </Link>
              ) : null}
            </div>

            {(previous || next) && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                {previous ? (
                  <Link href={`/blog/${previous.slug}`} className="glass-card p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2">
                      Previous
                    </p>
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                      {previous.title}
                    </h2>
                  </Link>
                ) : (
                  <div />
                )}

                {next ? (
                  <Link href={`/blog/${next.slug}`} className="glass-card p-5 md:text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2">
                      Next
                    </p>
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                      {next.title}
                    </h2>
                  </Link>
                ) : null}
              </div>
            )}

            {relatedPosts.length > 0 ? (
              <section className="mt-16 pt-8 border-t border-[var(--color-border)]">
                <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-3">
                      Keep Exploring
                    </p>
                    <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
                      Related posts
                    </h2>
                  </div>
                  <Link
                    href="/search"
                    className="text-sm text-[var(--color-text-accent)] hover:text-[var(--color-accent-secondary)] transition-colors"
                  >
                    Search the archive →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.slug}
                      href={`/blog/${relatedPost.slug}`}
                      className="glass-card glow-border p-5"
                    >
                      <div className="flex items-center gap-2 flex-wrap mb-3">
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-accent-glow)] text-[var(--color-accent-secondary)] font-medium">
                          {relatedPost.category}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)]">
                          {relatedPost.readingTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold mb-2 text-[var(--color-text-primary)]">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {relatedPost.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </article>
    </>
  );
}
