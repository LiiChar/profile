'use server';

import { db } from '@/db/db';
import { blogs } from '@/db/tables/blog';
import translate from 'google-translate-api-x';
import { revalidatePath } from 'next/cache';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';

const LANGS = ['ru', 'en'] as const;
const parseTags = (tags?: string) =>
	(tags ?? '')
		.split(',')
		.map((tag) => tag.trim())
		.filter(Boolean);

export const createBlog = async (
	data: {
		title: string;
		content: string;
		userId: number;
		tags?: string;
		image?: string;
		description?: string;
	},
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);

	if (!data.userId) {
		throw Error(t('error.blog.userRequired', 'A user is required'));
	}

	if (!data.title) {
		throw Error(t('error.blog.titleRequired', 'A title is required'));
	}

	if (!data.content) {
		throw Error(t('error.blog.contentRequired', 'Content is required'));
	}

	const [resTitle, resContent, resTags] = await Promise.all([
		translate(data.title, { to: 'en' }),
		translate(data.content, { to: 'en' }),
		data.tags ? translate(data.tags, { to: 'en' }) : Promise.resolve(null),
	]);

	const newBlog = await db
		.insert(blogs)
		.values({
			userId: data.userId,
			title: data.title,
			content: data.content,
			tags: data.tags,
			image: data.image,
			lang: {
				en: {
					content: resContent.text,
					title: resTitle.text,
					tags: resTags?.text,
				},
			},
		})
		.returning();

	if (!newBlog[0]) {
		throw Error(t('error.blog.createFailed', 'Failed to create the article. Please try again later'));
	}

	const blogId = newBlog[0].id;
	const tags = parseTags(data.tags);
	LANGS.forEach((lang) => {
		revalidatePath(`/${lang}`);
		revalidatePath(`/${lang}/blog`);
		revalidatePath(`/${lang}/blog/${blogId}`);
		tags.forEach((tag) => revalidatePath(`/${lang}/blog/tag/${tag}`));
	});

	return newBlog[0];
};
