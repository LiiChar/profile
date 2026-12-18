'use client';

import { useState } from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text-client';

export default function LoginPage() {
	const [isRegister, setIsRegister] = useState(false);

	return (
		<main className='mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10'>
			<Card className='w-full'>
				<CardHeader className='space-y-3 text-center'>
					<p className='site-eyebrow justify-center'>
						<Text text='page.login.eyebrow' />
					</p>
					<CardTitle className='text-center text-2xl'>
						{isRegister ? (
							<Text text='page.login.titleRegister' />
						) : (
							<Text text='page.login.titleLogin' />
						)}
					</CardTitle>
					<p className='text-sm text-[var(--site-muted)]'>
						{isRegister ? (
							<Text text='page.login.subtitleRegister' />
						) : (
							<Text text='page.login.subtitleLogin' />
						)}
					</p>
					<div className='flex justify-center gap-2 pt-2'>
						<Button
							variant={!isRegister ? 'default' : 'outline'}
							size='sm'
							onClick={() => setIsRegister(false)}
						>
							<Text text='page.login.loginButton' />
						</Button>
						<Button
							variant={isRegister ? 'default' : 'outline'}
							size='sm'
							onClick={() => setIsRegister(true)}
						>
							<Text text='page.login.registerButton' />
						</Button>
					</div>
				</CardHeader>
				<CardContent className='pt-2'>
					{isRegister ? <RegisterForm /> : <LoginForm />}
				</CardContent>
			</Card>
		</main>
	);
}
