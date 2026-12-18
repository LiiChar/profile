'use server';

import { db } from '@/db/db';
import { users, UserType } from '@/db/tables/user';
import { eq } from 'drizzle-orm';
import { getCurrentUser } from './login';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';

export interface UpdateProfileData {
	name: string;
	username: string;
	photo?: string;
}

export const updateProfile = async (
	data: Partial<Omit<UserType, 'id'>>,
	lang: Lang = 'ru',
) => {
	const t = await createServerTranslator(lang);

	try {
		const user = await getCurrentUser();
		if (!user) {
			throw new Error(t('error.auth.notAuthenticated', 'Not authenticated'));
		}

		await db
			.update(users)
			.set({
				name: data.name,
				photo: data.photo ?? null,
			})
			.where(eq(users.id, user.id));

		return { success: true, message: t('auth.profile.success', 'Profile updated!') };
	} catch (error) {
		console.error('[UPDATE PROFILE ERROR]', error);
		throw new Error(error instanceof Error ? error.message : t('error.profile.updateFailed', 'Failed to update the profile'));
	}
};
