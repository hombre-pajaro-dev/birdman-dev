import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Writing — MDX files rendered via Astro content pipeline
const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
    readingTime: z.string(),
  }),
});

// YAML collections — read via Keystatic reader in pages,
// defined here to suppress Astro 5 auto-generation warnings.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    subtitle: z.string(),
    blurb: z.string(),
    tags: z.array(z.string()),
    year: z.string(),
    stars: z.string(),
    featured: z.boolean().default(false),
    url: z.string().optional(),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/releases' }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    meta: z.string(),
    year: z.string(),
    active: z.boolean().default(false),
    audioUrl: z.string().optional(),
  }),
});

const adventures = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/adventures' }),
  schema: z.object({
    place: z.string(),
    yearMonth: z.string(),
    note: z.string(),
  }),
});

export const collections = { writing, projects, releases, adventures };
