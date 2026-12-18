'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { updateProfile } from '@/action/auth/updateProfile';
import { UserType } from '@/db/tables/user';
import Image from 'next/image';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const UserProfileForm = ({ user }: { user: UserType }) => {
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		name: user.name,
		photo: user.photo || '',
	});
	const router = useRouter();
	const { dict, lang } = useDictionary();
	const t = (k: string, fb: string) => (getFromDict(dict, k) as string) || fb;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		try {
			const result = await updateProfile(formData, lang);
			if (result.success) {
				toast(t('auth.profile.success', 'Profile updated!'));
				router.refresh();
			}
		} catch (error: any) {
			toast(error.message || t('auth.profile.error', 'Update error'));
		} finally {
			setLoading(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData(prev => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	return (
		<div className='space-y-4'>
			{user.photo && (
				<div className='flex justify-center mb-4'>
					<Image
						src={user.photo}
						alt={user.name}
						width={96}
						height={96}
						className='w-24 h-24 rounded-full object-cover'
					/>
				</div>
			)}
			<form onSubmit={handleSubmit} className='space-y-4'>
				<div>
					<Label htmlFor='name'>{t('auth.profile.nameLabel', 'Name')}</Label>
					<Input
						id='name'
						name='name'
						type='text'
						required
						value={formData.name}
						onChange={handleChange}
						placeholder={t('auth.profile.namePlaceholder', 'Your name')}
					/>
				</div>
				<div>
					<Label htmlFor='photo'>{t('auth.profile.photoLabel', 'Photo (URL)')}</Label>
					<Input
						id='photo'
						name='photo'
						type='url'
						value={formData.photo}
						onChange={handleChange}
						placeholder={t('auth.profile.photoPlaceholder', 'Link to photo')}
					/>
				</div>
				<Button type='submit' disabled={loading}>
					{loading ? t('auth.profile.submitting', 'Updating...') : t('auth.profile.submit', 'Update profile')}
				</Button>
			</form>
		</div>
	);
};
