import { Text } from '@/components/ui/text-server';
import ArticleNav from '@/widgets/article/ArticleNav';

export const dynamic = 'force-static';

export default async function CookiePolicyPage() {
	return (
		<main className='px-4 py-10 sm:px-6 md:py-14'>
			<div className='cookie-policy-content mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_220px]'>
				<div className='min-w-0'>
					<header className='mb-10'>
						<p className='site-eyebrow mb-4'>
							<Text text='layout.cookiePolicy.eyebrow' />
						</p>
						<h1 className='text-4xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-5xl'>
							<Text text='layout.cookiePolicy.title' />
						</h1>
					</header>

					<div className='max-w-none space-y-10'>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.whatAreCookies.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.whatAreCookies.content' />
							</p>
						</section>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.howWeUse.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.howWeUse.content' />
							</p>
							<ul className='list-disc space-y-2 pl-6 text-[var(--site-muted)]'>
								<li><Text text='layout.cookiePolicy.howWeUse.essential' /></li>
								<li><Text text='layout.cookiePolicy.howWeUse.preferences' /></li>
								<li><Text text='layout.cookiePolicy.howWeUse.analytics' /></li>
								<li><Text text='layout.cookiePolicy.howWeUse.language' /></li>
							</ul>
						</section>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.thirdParty.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.thirdParty.content' />
							</p>
							<ul className='list-disc space-y-2 pl-6 text-[var(--site-muted)]'>
								<li><Text text='layout.cookiePolicy.thirdParty.analytics' /></li>
								<li><Text text='layout.cookiePolicy.thirdParty.social' /></li>
							</ul>
						</section>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.yourRights.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.yourRights.content' />
							</p>
						</section>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.manageCookies.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.manageCookies.content' />
							</p>
						</section>
						<section className='space-y-3'>
							<h2 className='text-2xl font-semibold tracking-tight text-[var(--site-foreground)]'>
								<Text text='layout.cookiePolicy.changes.title' />
							</h2>
							<p className='text-base leading-7 text-[var(--site-muted)]'>
								<Text text='layout.cookiePolicy.changes.content' />
							</p>
						</section>
					</div>
				</div>

				<aside className='hidden lg:block'>
					<div className='sticky top-24 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]/60 p-4'>
						<p className='mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--site-subtle)]'>
							<Text text='layout.cookiePolicy.eyebrow' />
						</p>
						<ArticleNav
							className='static max-w-none translate-x-0'
							targetSelect='.cookie-policy-content'
						/>
					</div>
				</aside>
			</div>
		</main>
	);
}
