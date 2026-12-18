import { getDictionary, getFromDict } from '@/dictionaries/dictionaries';
import { Lang } from '@/types/i18n';

export const createServerTranslator = async (lang: Lang = 'ru') => {
	const dict = await getDictionary(lang);

	return (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;
};
