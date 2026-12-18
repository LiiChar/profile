'use server'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentUser } from '@/action/auth/login';
import { redirect } from 'next/navigation';
import { UserProfileForm } from '@/components/auth/UserProfileForm';
import { UserType } from '@/db/tables/user';
import { Logout } from '@/components/auth/Logout';
import { Text } from '@/components/ui/text-server';

export default async function Settings() {
	const user = await getCurrentUser();

	if (!user) {
		redirect('/login');
	}

	return (
		<main className='mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-14'>
			<header className='mb-10'>
				<p className='site-eyebrow mb-4'>
					<Text text='page.settings.eyebrow' />
				</p>
				<h1 className='text-4xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-5xl'>
					<Text text='page.settings.profileTitle' />
				</h1>
				<p className='mt-4 text-base leading-7 text-[var(--site-muted)]'>
					<Text text='page.settings.subtitle' />
				</p>
			</header>

			<div className='space-y-6'>
				<Card>
					<CardHeader>
						<CardTitle>
							<Text text='page.settings.profileTitle' />
						</CardTitle>
					</CardHeader>
					<CardContent>
						<UserProfileForm user={user as UserType} />
					</CardContent>
				</Card>
				<Card className='gap-0'>
					<CardHeader>
						<CardTitle>
							<Text text='page.settings.actionsTitle' />
						</CardTitle>
					</CardHeader>
					<CardContent className='pt-6'>
						<Logout />
					</CardContent>
				</Card>
			</div>
		</main>
	);
}
