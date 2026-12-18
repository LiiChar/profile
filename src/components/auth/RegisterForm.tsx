'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { register } from '@/action/auth/register';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const RegisterForm = () => {
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		name: '',
		username: '',
		password: '',
		photo: ''
	});
	const router = useRouter();
	const { dict } = useDictionary();
	const t = (k: string, fb: string) => (getFromDict(dict, k) as string) || fb;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		try {
			const result = await register(formData);
			if (result.success) {
				localStorage.setItem('user', JSON.stringify(result.user));
				toast(t('auth.register.success', 'Account created!'));
				router.refresh();
			}
		} catch (error: any) {
			toast(error.message || t('auth.register.error', 'Registration error'));
		} finally {
			setLoading(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData(prev => ({
			...prev,
			[e.target.name]: e.target.value
		}));
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
			<div>
				<Label htmlFor="name">{t('auth.register.nameLabel', 'Name')}</Label>
				<Input
					id="name"
					name="name"
					type="text"
					required
					value={formData.name}
					onChange={handleChange}
					placeholder={t('auth.register.namePlaceholder', 'Your name')}
				/>
			</div>
			<div>
				<Label htmlFor="username">{t('auth.register.usernameLabel', 'Username')}</Label>
				<Input
					id="username"
					name="username"
					type="text"
					required
					value={formData.username}
					onChange={handleChange}
					placeholder={t('auth.register.usernamePlaceholder', 'Your username')}
				/>
			</div>
			<div>
				<Label htmlFor="password">{t('auth.register.passwordLabel', 'Password')}</Label>
				<Input
					id="password"
					name="password"
					type="password"
					required
					value={formData.password}
					onChange={handleChange}
					placeholder={t('auth.register.passwordPlaceholder', 'Your password')}
				/>
			</div>
			<div>
				<Label htmlFor="photo">{t('auth.register.photoLabel', 'Photo (URL)')}</Label>
				<Input
					id="photo"
					name="photo"
					type="url"
					value={formData.photo}
					onChange={handleChange}
					placeholder={t('auth.register.photoPlaceholder', 'Link to photo (optional)')}
				/>
			</div>
			<Button type="submit" disabled={loading} className="w-full">
				{loading ? t('auth.register.submitting', 'Signing up...') : t('auth.register.submit', 'Sign up')}
			</Button>
		</form>
	);
};
