import { BlogCard } from '@/components/blog/BlogCard';
import { db } from '@/db/db';
import { Text } from '@/components/ui/text-server';
import { Lang } from '@/types/i18n';

export const dynamic = 'force-static';

export default async function Blog({
	params,
}: {
	params: Promise<{ lang: Lang }>;
}) {
	const { lang } = await params;
	const blogs = await db.query.blogs.findMany();

	return (
		<main id='main-content' className='px-4 py-10 sm:px-6 md:py-14'>
			<div className='mx-auto max-w-6xl'>
				<header className='mb-10 md:mb-12'>
					<p className='site-eyebrow mb-4'>
						<Text text='page.main.blog.eyebrow' />
					</p>
					<h1 className='text-4xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-5xl'>
						<Text text='page.main.blog.title' />
					</h1>
					<p className='mt-4 max-w-2xl text-base leading-7 text-[var(--site-muted)]'>
						<Text text='page.blog.subtitle' />
					</p>
					<p className='mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--site-subtle)]'>
						{blogs.length} <Text text='page.blog.countLabel' />
					</p>
				</header>

				{blogs.length > 0 ? (
					<div className='grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
						{blogs.map(blog => (
							<BlogCard
								className='h-full'
								blog={blog}
								lang={lang}
								key={blog.id}
							/>
						))}
					</div>
				) : (
					<div className='rounded-xl border border-dashed border-[var(--site-border)] px-6 py-12 text-center text-sm text-[var(--site-muted)]'>
						<Text text='blog.empty' />
					</div>
				)}
			</div>
		</main>
	);
}
