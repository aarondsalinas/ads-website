import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import {
  caseStudySchema,
  credentialSchema,
  pageSchema,
  practiceSchema,
  pressSchema,
  publicationSchema,
} from '@/content/schemas';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: ({ image }) => caseStudySchema(image),
});

const practices = defineCollection({
  loader: file('src/content/data/practices.yaml'),
  schema: practiceSchema,
});

const credentials = defineCollection({
  loader: file('src/content/data/credentials.yaml'),
  schema: credentialSchema,
});

const press = defineCollection({
  loader: file('src/content/data/press.yaml'),
  schema: pressSchema,
});

const publications = defineCollection({
  loader: file('src/content/data/publications.yaml'),
  schema: ({ image }) => publicationSchema(image),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema,
});

// `testimonials` (schema: testimonialSchema) is registered once the first real,
// attributed quote with permission exists; an empty collection only adds noise.
export const collections = { caseStudies, practices, credentials, press, publications, pages };
