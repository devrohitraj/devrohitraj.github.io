import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const requiredFields = ["title", "description", "date", "tags", "category"];
const errors = [];

for (const filename of fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".mdx"))) {
  const filePath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(raw);

  for (const field of requiredFields) {
    if (data[field] === undefined || data[field] === null || data[field] === "") {
      errors.push(`${filename}: missing required frontmatter field "${field}"`);
    }
  }

  if (data.date && Number.isNaN(new Date(data.date).getTime())) {
    errors.push(`${filename}: invalid date "${data.date}"`);
  }

  if (data.tags && !Array.isArray(data.tags)) {
    errors.push(`${filename}: "tags" must be an array`);
  }
}

if (errors.length > 0) {
  console.error("Content validation failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Content validation passed");
