import { getCurrentUser } from '@/action/auth/login';
import Link from 'next/link';
import { Text } from '@/components/ui/text-server';

export const UserMenu = async () => {
	const user = await getCurrentUser();

	if (!user) {
		return (
			<Link href="/login" className="text-sm font-medium hover:text-primary">
				<Text text='layout.userMenu.login' />
			</Link>
		);
	}

	return (
		<div className="flex items-center gap-4">
			<span className="text-sm">{user.name}</span>
			<Link href="/settings" className="text-sm hover:text-primary">
				<Text text='layout.userMenu.settings' />
			</Link>
		</div>
	);
};
