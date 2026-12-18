'use server';

import { db } from '@/db/db';
import { projects, ProjectType } from '@/db/tables/project';
import { eq } from 'drizzle-orm';
import translate from 'google-translate-api-x';
import { revalidatePath } from 'next/cache';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';
// import translate from 'google-translate-api-x';

export const updateProject = async (
	data: Partial<
		Pick<
			ProjectType,
			| 'id'
			| 'userId'
			| 'title'
			| 'content'
			| 'image'
			| 'description'
			| 'author'
			| 'repoName'
			| 'url'
			| 'tags'
			| 'lang'
			| 'gallery'
		>
	>,
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);

	// TODO
	// if (data.authorId != data.userId) {
	if (!data.id) {
		throw Error(
			t('error.project.noId', 'A project ID is required to update the project')
		);
	}

	if (!data.userId) {
		throw Error(
			t('error.project.notAuthor', 'Only the author or a moderator can update this project')
		);
	}

	if (data.image) {
		const fetchData = await fetch(data.image);
		const buffer = await fetchData.arrayBuffer();
		const stringifiedBuffer = Buffer.from(buffer).toString('base64');
		const contentType = fetchData.headers.get('content-type');
		const imageBase64 = `data:${contentType};base64,${stringifiedBuffer}`;
		data.image = imageBase64;
	}

	const existedBlog = await db.query.projects.findFirst({
		where: () => eq(projects.id, data.id!),
	});

	if (!existedBlog) {
		throw Error(t('error.project.notFound', 'Project not found') + ': ' + data.id);
	}

	const [resTitle, resContent, resDescription, resTags] = await Promise.all([
		data.title ? translate(data.title, { to: 'en' }) : Promise.resolve(null),
		data.content ? translate(data.content, { to: 'en' }) : Promise.resolve(null),
		data.description
			? translate(data.description, { to: 'en' })
			: Promise.resolve(null),
		data.tags ? translate(data.tags, { to: 'en' }) : Promise.resolve(null),
	]);

	const updatedBlog = await db
		.update(projects)
		.set({
			...data,
			userId: data.userId,
			title: data.title,
			content: data.content,
			lang: {
				en: {
					...existedBlog.lang?.en,
					...data.lang?.en,
					content: resContent?.text || data.lang?.en?.content || existedBlog.lang?.en?.content || '',
					title: resTitle?.text || data.lang?.en?.title || existedBlog.lang?.en?.title || '',
					description:
						resDescription?.text ||
						data.lang?.en?.description ||
						existedBlog.lang?.en?.description ||
						'',
					tags:
						resTags?.text ||
						data.lang?.en?.tags ||
						existedBlog.lang?.en?.tags ||
						null,
				},
			},
		})
		.where(eq(projects.id, data.id))
		.returning();

	if (!updatedBlog[0]) {
		throw Error(t('error.project.updateFailed', 'Failed to update the project. Please try again later'));
	}

	const LANGS = ['ru', 'en'] as const;
	const parseTags = (tags?: string | null) =>
		(tags ?? '')
			.split(',')
			.map((tag) => tag.trim())
			.filter(Boolean);
	const tagSet = new Set([
		...parseTags(existedBlog.tags),
		...parseTags(data.tags),
	]);
	LANGS.forEach((lang) => {
		revalidatePath(`/${lang}`);
		revalidatePath(`/${lang}/projects`);
		revalidatePath(`/${lang}/projects/${data.id}`);
		tagSet.forEach((tag) => revalidatePath(`/${lang}/projects/tag/${tag}`));
	});
};
