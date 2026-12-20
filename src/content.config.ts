import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
const base={title:z.string(),description:z.string(),date:z.coerce.date(),tags:z.array(z.string()).default([]),category:z.string().optional(),draft:z.boolean().default(false)};
const garden=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/garden'}),schema:z.object({...base,status:z.enum(['Seedling','Growing','Evergreen']).default('Seedling'),related:z.array(z.string()).default([])})});
const journal=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/journal'}),schema:z.object({...base})});
const projects=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/projects'}),schema:z.object({...base,status:z.string().default('In progress'),period:z.string().optional(),role:z.string().optional(),links:z.array(z.object({label:z.string(),url:z.string()})).default([])})});
export const collections={garden,journal,projects};