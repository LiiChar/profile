'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { login } from '@/action/auth/login';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const LoginForm = () => {
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		name: '',
		password: ''
	});
	const router = useRouter();
	const { dict } = useDictionary();
	const t = (k: string, fb: string) => (getFromDict(dict, k) as string) || fb;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		try {
			const result = await login(formData);
			if (result.success) {
				localStorage.setItem('user', JSON.stringify(result.user));
				toast(t('auth.login.success', 'Signed in successfully!'));
				router.refresh();
			}
		} catch (error: any) {
			toast(error.message || t('auth.login.error', 'Sign-in error'));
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
		<form onSubmit={handleSubmit} className='space-y-4 max-w-md mx-auto'>
			<div>
				<Label htmlFor='name'>{t('auth.login.nameLabel', 'Name')}</Label>
				<Input
					id='name'
					name='name'
					type='text'
					required
					value={formData.name}
					onChange={handleChange}
					placeholder={t('auth.login.namePlaceholder', 'Your name')}
				/>
			</div>
			<div>
				<Label htmlFor='password'>{t('auth.login.passwordLabel', 'Password')}</Label>
				<Input
					id='password'
					name='password'
					type='password'
					required
					value={formData.password}
					onChange={handleChange}
					placeholder={t('auth.login.passwordPlaceholder', 'Your password')}
				/>
			</div>
			<Button loading={loading} type='submit' disabled={loading} className='w-full'>
				{loading ? t('auth.login.submitting', 'Signing in...') : t('auth.login.submit', 'Sign in')}
			</Button>
		</form>
	);
};
