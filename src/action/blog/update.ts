'use server';

import { db } from '@/db/db';
import { blogs, BlogType } from '@/db/tables/blog';
import { eq } from 'drizzle-orm';
import translate from 'google-translate-api-x';
import { revalidatePath } from 'next/cache';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';

const LANGS = ['ru', 'en'] as const;

export const updateBlog = async (
	data: Partial<Pick<BlogType, 'id' | 'userId' | 'title' | 'content' | 'lang' | 'image'>>,
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);

	// TODO
	// if (data.authorId != data.userId) {
	if (!data.id) {
		throw Error(
			t('error.blog.noId', 'An article ID is required to update the article')
		);
	}

	if (!data.userId) {
		throw Error(
			t('error.blog.notAuthor', 'Only the author or a moderator can update this article')
		);
	}

	const existedBlog = await db.query.blogs.findFirst({
		where: () => eq(blogs.id, data.id!),
	});

	if (!existedBlog) {
		throw Error(t('error.blog.notFound', 'Article not found') + ': ' + data.id);
	}
	let resTitle = null;
	let resContent = null;

	try {
		resTitle = data.title
			? (await translate(data.title, { to: 'en' })).text
			: null;
		resContent = data.content
			? (await translate(data.content, { to: 'en' })).text
			: null;
	} catch (e) {
		if (e instanceof Error) {
			console.log('Translate error');
		}
	}
	

	const updatedBlog = await db
		.update(blogs)
		.set({
			image: data?.image ?? null,
			userId: data.userId,
			title: data.title,
			content: data.content,
			lang: {
				en: {
					...existedBlog.lang?.en,
					content: resContent || existedBlog.lang?.en?.content || '',
					title: resTitle || existedBlog.lang?.en?.title || '',
				},
			},
		})
		.where(eq(blogs.id, data.id))
		.returning();

	if (!updatedBlog[0]) {
		throw Error(t('error.blog.updateFailed', 'Failed to update the article. Please try again later'));
	}

	LANGS.forEach((lang) => {
		revalidatePath(`/${lang}`);
		revalidatePath(`/${lang}/blog`);
		revalidatePath(`/${lang}/blog/${data.id}`);
	});
};
