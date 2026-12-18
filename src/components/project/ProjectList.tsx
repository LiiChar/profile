
'use client';

import { ProjectType } from '@/db/tables/project';
import { cn } from '@/lib/utils';
import { ProjectCard } from '@/components/project/ProjectCard';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

type ProjectListVariant = 'grid' | 'column' | 'vertical' | 'column-2';

const style: Record<
	ProjectListVariant,
	{
		wrapper: string;
		item: string;
	}
> = {
	column: {
		wrapper: 'flex-col gap-4',
		item: 'w-full',
	},
	grid: {
		wrapper: 'flex flex-row flex-wrap gap-2',
		item: 'w-full sm:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]',
	},
	vertical: {
		wrapper: 'flex-row gap-4',
		item: 'w-full',
	},
	'column-2': {
		wrapper: 'block columns-1 sm:columns-2 gap-x-4',
		item: 'mb-4 break-inside-avoid',
	},
};

type ProjectListProps = {
	projects: ProjectType[];
	variant?: ProjectListVariant;
	filter?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

export const ProjectList = ({
	projects,
	variant = 'grid',
	filter = false,
	...attr
}: ProjectListProps) => {
	const [currentTag, setCurrentTag] = useState('All');
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const tags = useMemo(() => {
		const tagsSet = new Set<string>();

		projects.forEach(project => {
			project.tags
				?.split(',')
				.map(tag => tag.trim())
				.filter(Boolean)
				.forEach(tag => tagsSet.add(tag));
		});

		return ['All', ...Array.from(tagsSet)];
	}, [projects]);

	const filteredProjects = useMemo(() => {
		if (currentTag === 'All') {
			return projects;
		}

		return projects.filter(project =>
			(project.tags ?? '')
				.split(',')
				.map(tag => tag.trim())
				.includes(currentTag)
		);
	}, [projects, currentTag]);

	const handleTagClick = (tag: string) => {
		setCurrentTag(tag);
	};

	const renderTags = () =>
		tags.map(tag => {
			const label = tag === 'All' ? t('project.filter.all', 'All') : tag;
			const isActive = currentTag === tag;
			return (
				<Button
					type='button'
					onClick={() => handleTagClick(tag)}
					className={cn(
						'rounded-full border border-border/70 px-3 text-sm transition-colors',
						isActive
							? 'bg-foreground text-background hover:bg-foreground/90'
							: 'bg-background/60 text-muted-foreground hover:text-foreground'
					)}
					key={tag}
					variant='secondary'
					aria-pressed={isActive}
				>
					{label}
				</Button>
			);
		});

	return (
		<div className='space-y-6'>
			{filter && tags.length > 1 && (
				<div className='flex w-full flex-wrap gap-2'>
					{renderTags()}
				</div>
			)}

			<motion.section
				layout
				className={cn('flex', style[variant].wrapper, attr.className)}
			>
				<AnimatePresence mode='popLayout'>
					{filteredProjects.map((project, index) => (
						<motion.div
							key={project.id}
							layout
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{
								duration: 0.28,
								delay: Math.min(index * 0.03, 0.2),
							}}
							className={cn(style[variant].item, variant === 'grid' && 'min-w-0')}
						>
							<ProjectCard
								link={`/${lang}/projects/${project.id}`}
								limitTag={3}
								className='h-full w-full'
								variant='background'
								project={project}
							/>
						</motion.div>
					))}
				</AnimatePresence>
			</motion.section>

			{filteredProjects.length === 0 && (
				<div className='rounded-xl border border-dashed border-border bg-card/30 px-6 py-10 text-center text-sm text-muted-foreground'>
					{t('project.filter.empty', 'No projects found for this tag.')}
				</div>
			)}
		</div>
	);
};
