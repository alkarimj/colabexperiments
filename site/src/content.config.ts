import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional().default(''),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // YouTube, Vimeo, Figma or /media/*.mp4 — shown under the cover.
    video: z.string().optional(),
    draft: z.boolean().optional().default(false),
    legacyUrl: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    order: z.number(),
    summary: z.string().default(''),
    shape: z.enum(['sun', 'halftone', 'pearl', 'cube', 'rings']).default('sun'),
    cover: z.string().optional(),
    role: z.string().optional(),
    timeline: z.string().optional(),
    team: z.string().optional(),
    tools: z.string().optional(),
    overview: z.string().optional(),
    problem: z.string().optional(),
    process: z.string().optional(),
    figma: z.string().optional(),
    solution: z.string().optional(),
    outcome: z.string().optional(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).optional().default([]),
    video: z.string().optional(),
    reflection: z.string().optional(),
    gallery: z.array(z.object({
      title: z.string(),
      caption: z.string().optional(),
      video: z.string().optional(),
      image: z.string().optional(),
    })).optional().default([]),
    // false = the page exists but has no card on the home page
    // true = everything below the title needs the case-study password
    protected: z.boolean().optional().default(true),
    showOnHome: z.boolean().optional().default(true),
    draft: z.boolean().optional().default(false),
    legacyUrl: z.string().optional(),
  }),
});

export const collections = { blog, projects };
