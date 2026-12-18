'use server';

import { db } from '@/db/db';
import { projects } from '@/db/tables/project';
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

export const createProject = async (
	data: {
		title: string;
		content: string;
		userId: number;
		image?: string;
		author?: string;
		repoName?: string;
		url?: string;
		description?: string;
		tags?: string;
		gallery?: any;
	},
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);

	if (!data.userId) {
		throw Error(t('error.project.userRequired', 'A user is required'));
	}

	if (!data.title) {
		throw Error(t('error.project.titleRequired', 'A title is required'));
	}

	if (!data.content) {
		throw Error(t('error.project.contentRequired', 'Content is required'));
	}

	if (data.image) {
		const fetchData = await fetch(data.image);
		const buffer = await fetchData.arrayBuffer();
		const stringifiedBuffer = Buffer.from(buffer).toString('base64');
		const contentType = fetchData.headers.get('content-type');
		const imageBase64 = `data:${contentType};base64,${stringifiedBuffer}`;
		data.image = imageBase64;
	}

	const [resTitle, resContent, resDescription, resTags] = await Promise.all([
		translate(data.title, { to: 'en' }),
		translate(data.content, { to: 'en' }),
		data.description ? translate(data.description, { to: 'en' }) : Promise.resolve(null),
		data.tags ? translate(data.tags, { to: 'en' }) : Promise.resolve(null),
	]);

	const newProject = await db
		.insert(projects)
		.values({
			userId: data.userId,
			title: data.title,
			content: data.content,
			image: data.image,
			author: data.author || 'LiiChar',
			repoName: data.repoName,
			url: data.url,
			description: data.description,
			tags: data.tags,
			gallery: data.gallery,
			lang: {
				en: {
					content: resContent.text,
					title: resTitle.text,
					description: resDescription?.text,
					tags: resTags?.text,
				},
			},
		})
		.returning();

	if (!newProject[0]) {
		throw Error(t('error.project.createFailed', 'Failed to create the project. Please try again later'));
	}

	const projectId = newProject[0].id;
	const tags = parseTags(data.tags);
	LANGS.forEach((lang) => {
		revalidatePath(`/${lang}`);
		revalidatePath(`/${lang}/projects`);
		revalidatePath(`/${lang}/projects/${projectId}`);
		tags.forEach((tag) => revalidatePath(`/${lang}/projects/tag/${tag}`));
	});

	return newProject[0];
};
