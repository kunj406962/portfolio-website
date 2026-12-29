import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
export const collections={projects:defineCollection({loader:glob({pattern:'*.md',base:'./src/content/projects'}),schema:z.object({title:z.string(),summary:z.string(),category:z.string(),order:z.number().default(99),featured:z.boolean().default(false),images:z.array(z.string()).default([]),github:z.string().nullish(),demo:z.string().optional()})})};
