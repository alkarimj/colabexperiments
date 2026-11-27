import { getCollection } from 'astro:content';
import { marked } from 'marked';

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getHomeProjects() {
  return (await getProjects()).filter((p) => p.data.showOnHome);
}

/** Split a markdown body into sections at each "## Heading". */
export function splitSections(body = '') {
  const parts = body.split(/^##\s+(.+)$/m);
  const out: { heading: string; html: string }[] = [];
  if (parts[0].trim()) out.push({ heading: '', html: md(parts[0]) });
  for (let i = 1; i < parts.length; i += 2) out.push({ heading: parts[i].trim(), html: md(parts[i + 1]) });
  return out;
}

/** Render a markdown string from frontmatter (case-study sections). */
export function md(text?: string) {
  return text ? (marked.parse(text, { async: false }) as string) : '';
}
