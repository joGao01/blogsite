import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: () =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			updatedDate: z.coerce.date().optional(),
			// loads images directly from public/images dir
			heroImage: z.string().regex(/^\/images\/blog\//).optional(),
		}),
});

export const collections = { blog };
