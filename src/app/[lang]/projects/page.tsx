import { db } from '@/db/db';
import { ProjectList } from '@/components/project/ProjectList';
import { Text } from '@/components/ui/text-server';

export const dynamic = 'force-static';

export default async function Projects() {
	const projects = await db.query.projects.findMany();

	return (
		<main id='main-content' className='px-4 py-10 sm:px-6 md:py-14'>
			<div className='mx-auto max-w-6xl'>
				<header className='mb-10 md:mb-12'>
					<p className='site-eyebrow mb-4'>
						<Text text='project.featuredProjects' />
					</p>
					<h1 className='text-4xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-5xl'>
						<Text text='page.project.title' />
					</h1>
					<p className='mt-4 max-w-2xl text-base leading-7 text-[var(--site-muted)]'>
						<Text text='page.projects.subtitle' />
					</p>
					<p className='mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--site-subtle)]'>
						{projects.length} <Text text='page.projects.countLabel' />
					</p>
				</header>

				<ProjectList
					filter={true}
					projects={projects}
					variant='grid'
				/>
			</div>
		</main>
	);
}
