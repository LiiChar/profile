'use client';

import { createContext, ReactNode, useContext } from 'react';
import { Dictionary, Lang } from '@/types/i18n';
import ruDictionary from '@/dictionaries/ru.json';

type DictionaryValue = {
	dict: Dictionary;
	lang: Lang;
};

type Props = DictionaryValue & { children: ReactNode };

export const DictionaryContext = createContext<DictionaryValue | null>(null);

export const DictionaryProvider = ({ children, dict, lang }: Props) => (
	<DictionaryContext.Provider value={{ dict, lang }}>
		{children}
	</DictionaryContext.Provider>
);

export const useDictionary = () => {
	const value = useContext(DictionaryContext);

	// Fallback keeps components usable in tests and standalone renders.
	// In the app the provider always supplies the dictionary for the current locale.
	if (!value) {
		return {
			dict: ruDictionary as Dictionary,
			lang: 'ru' as Lang,
		};
	}

	return value;
};
