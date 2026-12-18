'use server';

import { gigaChat } from './giga';
import { googleChat } from './google';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';

export const chat = async (
	text: string,
	gen: 'google' | 'giga' = 'google',
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);
	const systemPrompt = t(
		'generate.systemPrompt',
		'You are an assistant. Generate a reply strictly within this context: "{text}".',
	).replace('{text}', text);

	let message = '';

	switch (gen) {
		case 'giga':
			message = await gigaChat(
				[
					{
						role: 'system',
						content: systemPrompt,
					},
					{
						role: 'user',
						content: text,
					},
				],
				'GigaChat-Pro',
				lang,
			);
			break;
		case 'google':
			message = await googleChat([
				{
					role: 'system',
					content: systemPrompt,
				},
				{
					role: 'user',
					content: text,
				},
			]) ?? '';
			break;
	}
	return message;
};
