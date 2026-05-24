import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SITE_URL = "https://devrohitraj.github.io";
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PUBLIC_DIR = path.join(process.cwd(), "public");

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getPosts() {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((filename) => {
      const filePath = path.join(POSTS_DIR, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(raw);

      return {
        slug: filename.replace(/\.mdx$/, ""),
        title: data.title ?? "Untitled",
        description: data.description ?? "",
        date: data.date ?? new Date().toISOString(),
        published: data.published !== false,
      };
    })
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function generateFeed(posts) {
  const items = posts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid>${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Rohit Raj</title>
    <link>${SITE_URL}</link>
    <description>Projects, research notes, and AI engineering writing from Rohit Raj.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
}

function generateSitemap(posts) {
  const routes = ["/", "/about", "/blog", "/projects", "/research", "/search"];
  const latestContentDate = posts[0]?.date
    ? new Date(posts[0].date).toISOString()
    : new Date("2026-01-01").toISOString();
  const urls = [
    ...routes.map((route) => ({ loc: `${SITE_URL}${route}`, lastmod: latestContentDate })),
    ...posts.map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: new Date(post.date).toISOString(),
    })),
  ];

  const body = urls
    .map(
      (url) => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function generateRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function writeFile(filename, contents) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, filename), contents);
}

const posts = getPosts();

writeFile("feed.xml", generateFeed(posts));
writeFile("sitemap.xml", generateSitemap(posts));
writeFile("robots.txt", generateRobots());

console.log("Generated feed.xml, sitemap.xml, and robots.txt");
