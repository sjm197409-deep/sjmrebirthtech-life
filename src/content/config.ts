import { defineCollection, z } from 'astro:content';
import { GUIDE_CATEGORIES } from '../config/site';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(GUIDE_CATEGORIES).default('域名与建站'),
    tags: z.array(z.string()).default(['实操教程']),
    difficulty: z.enum(['入门', '实操', '进阶']).default('实操'),
    videoUrl: z.string().url().optional(),
    videoTitle: z.string().optional(),
    videoPlatform: z.enum(['YouTube', 'Bilibili', '视频教程']).optional(),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
