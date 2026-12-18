'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { Rounded } from '@/components/animation/Rounded/rounded';
import { cn } from '@/lib/utils';
import { Text } from '@/components/ui/text-client';
import { PlusCircle } from 'lucide-react';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const NavigationLinks = ({isAdmin}: {isAdmin?: boolean}) => {
	const pathname = usePathname();
	const { dict } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '') || '/';
	const localeMatch = pathname.match(/^\/([a-z]{2})(?:\/|$)/);
	const locale = localeMatch?.[1];

	const withLocale = (href: string) => {
		if (!locale) return href;
		if (href === '/') return `/${locale}`;
		return `/${locale}${href}`;
	};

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
		<nav className='flex items-center' aria-label={t('layout.mainNavigation', 'Main navigation')}>
			{isAdmin && (
				<>
					<Link
						href={withLocale('/projects/create')}
						className={cn(
							'relative transition-all uration-300 hover:scale-105'
						)}
						aria-label={t('layout.createProject', 'Create new project')}
					>
						<PlusCircle size={16} />
					</Link>

					<Separator
						orientation='vertical'
						className={cn(
							'!w-4 !h-[1px]',
							isActive('/projects') ? 'opacity-100' : 'opacity-0'
						)}
					/>
				</>
			)}

			<Link
				href={withLocale('/projects')}
				className={cn(
					'relative text-sm border-[1px] border-transparent font-medium transition-all p-1 rounded-md no-underline duration-300 hover:border-foreground',
					isActive('/projects') &&
						' border-foreground   hover:bg-foreground hover:text-background'
				)}
			>
				<Text text='layout.header.links.projects' />
			</Link>

			<Separator
				orientation='vertical'
				className={cn(
					'!w-4 !h-[1px]',
					isActive('/projects') ? 'opacity-100' : 'opacity-0'
				)}
			/>

			<Link href={withLocale('/')} className='flex items-center' aria-label={t('layout.home', 'Home')}>
				<Rounded
					className={cn(
						'h-9 w-9 my-[4px] flex items-center justify-center text-lg transition-all duration-500'
					)}
				>
					ᚺᛙ
				</Rounded>
			</Link>

			<Separator
				orientation='vertical'
				className={cn(
					'!w-4 !h-[1px]',
					isActive('/blog') ? 'opacity-100' : 'opacity-0'
				)}
			/>

			<Link
				href={withLocale('/blog')}
				className={cn(
					'relative text-sm border-[1px] border-transparent font-medium transition-all p-1 rounded-md no-underline duration-300 hover:border-foreground',
					isActive('/blog') &&
						' border-foreground hover:bg-foreground hover:text-background'
				)}
			>
				<Text text='layout.header.links.blog' />
			</Link>

			{isAdmin && (
				<>
					<Separator
						orientation='vertical'
						className={cn(
							'!w-4 !h-[1px]',
							isActive('/blog') ? 'opacity-100' : 'opacity-0'
						)}
					/>
					<Link
						href={withLocale('/blog/create')}
						className={cn(
							'relative transition-all uration-300 hover:scale-105'
						)}
						aria-label={t('layout.createBlogPost', 'Create new blog post')}
					>
						<PlusCircle size={16} />
					</Link>
				</>
			)}
		</nav>
	);
};
