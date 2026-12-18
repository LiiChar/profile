'use client';

import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text-client';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const NavigationFooterLinks = () => {
	const pathname = usePathname();
	const localeMatch = pathname.match(/^\/([a-z]{2})(?:\/|$)/);
	const locale = localeMatch?.[1];

	const withLocale = (href: string) => {
		if (!locale) return href;
		if (href === '/') return `/${locale}`;
		return `/${locale}${href}`;
	};

	const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '') || '/';

	const isActive = (href: string): boolean => {
		const normalizedHref = href === '/' ? '/' : href.replace(/\/$/, '');
		if (normalizedHref === '/') {
			return pathWithoutLocale === '/' || pathWithoutLocale === '';
		}
		return (
			pathWithoutLocale.startsWith(normalizedHref + '/') ||
			pathWithoutLocale === normalizedHref
		);
	};

	return (
		<div className='flex flex-row items-center justify-center gap-1 text-center text-sm text-[var(--site-muted)]'>
			<Link
				href={withLocale('/resume')}
				className={cn(
					'relative rounded-md border border-transparent p-1 text-sm font-medium no-underline transition-all duration-300 hover:border-[var(--site-border)]',
					isActive('/resume') &&
						'border-[var(--site-border)] bg-[var(--site-foreground)] text-[var(--site-background)]'
				)}
			>
				<Text text='layout.footer.links.resume' />
			</Link>
			<Separator orientation='vertical' className='!h-[1px] !w-4' />
			<div className='px-1'>
				© {new Date().getFullYear()} <Text text='layout.footer.text' />
			</div>
			<Separator orientation='vertical' className='!h-[1px] !w-4' />
			<Link
				href={withLocale('/settings')}
				className={cn(
					'relative rounded-md border border-transparent p-1 text-sm font-medium no-underline transition-all duration-300 hover:border-[var(--site-border)]',
					isActive('/settings') &&
						'border-[var(--site-border)] bg-[var(--site-foreground)] text-[var(--site-background)]'
				)}
			>
				<Text text='layout.footer.links.settings' />
			</Link>
		</div>
	);
};
