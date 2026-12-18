'use client'

import { logout } from "@/action/auth/login";
import { Button } from "../ui/button";
import { redirect } from 'next/navigation';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const Logout = () => {
	const { dict } = useDictionary();
	const label = (getFromDict(dict, 'auth.logout.button') as string) || 'Sign out';
    const handleLogout = async () => {
      await logout();
      redirect('/');
    };
	return (
		<Button onClick={handleLogout} variant='destructive'>
			{label}
		</Button>
	);
};
