import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const labs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/labs' }),
  schema: z.object({
    title: z.string(),
    lab: z.number().int().positive(),
    summary: z.string(), // the TL;DR: what breaks, what the attacker gets, what fixes it
    owasp: z.string(), // e.g. LLM01
    atlas: z.string().optional(), // e.g. AML.T0051
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    youtube: z.string().optional(), // the video ID, not the full URL
    repo: z.string().url().optional(),
    requirements: z.string().optional(),
    downloads: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const toolkit = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/toolkit' }),
  schema: z.object({
    name: z.string(),
    kind: z.string(), // one line on what it is
    format: z.string(), // PDF, DOCX, MD, XLSX...
    href: z.string(), // /downloads/file.pdf or a GitHub link
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { labs, posts, toolkit };
