import { Text } from '@/components/ui/text-server';
import { ArrowUpRight, Github, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ResumeDownloadButtons } from '@/components/resume/ResumeDownloadButtons';
import ArticleNav from '@/widgets/article/ArticleNav';
import { getDictionary } from '@/dictionaries/dictionaries';
import { getFromDict } from '@/helpers/i18n-client';
import { LangParams } from '@/types/i18n';

export const dynamic = 'force-static';

const toHref = (value: string, type: 'mail' | 'telegram' | 'github' | 'url') => {
	if (!value) return '#';
	if (type === 'mail') return `mailto:${value}`;
	if (value.startsWith('http://') || value.startsWith('https://')) return value;
	return `https://${value.replace(/^\/+/, '')}`;
};

const displayUrl = (value: string) =>
	value.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default async function Resume({ params }: LangParams) {
	const { lang } = await params;
	const dict = await getDictionary(lang as 'en' | 'ru');
	const t = (path: string) => getFromDict(dict, path);

	const experienceItems =
		(t('page.resume.experience.positions') as Array<{
			position: string;
			company: string;
			website: string;
			location: string;
			date: string;
			description: string;
			responsibilities: string[];
		}>) ?? [];
	const technicalSkills = (t('page.resume.skills.technicalList') as string[]) ?? [];
	const projects =
		(t('page.resume.projects.items') as Array<{
			title: string;
			description: string;
			url: string;
		}>) ?? [];
	const languages =
		(t('page.resume.languages.items') as Array<{
			name: string;
			level: string;
		}>) ?? [];

	const telegram = (t('page.resume.contact.telegram') as string) ?? '';
	const email = (t('page.resume.contact.email') as string) ?? '';
	const github = (t('page.resume.contact.github') as string) ?? '';

	const sectionTitleClass =
		'scroll-mt-28 border-b border-[var(--site-border)] pb-3 text-2xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-3xl';
	const cardClass =
		'rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]/50 p-5 sm:p-6';
	const mutedClass = 'text-sm leading-7 text-[var(--site-muted)] sm:text-base';

	return (
		<main
			id='main-content'
			className='min-h-screen px-4 pt-24 pb-16 sm:px-6 md:pt-32 md:pb-24'
		>
			<div className='resume-content mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-12'>
				<div className='min-w-0 space-y-12'>
					<section
						id='summary'
						className='overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)]/60 p-6 shadow-sm backdrop-blur-sm sm:p-8'
					>
						<div className='flex flex-col gap-6'>
							<div className='space-y-4'>
								<p className='site-eyebrow'>
									<Text text='page.resume.summaryLabel' />
								</p>
								<div className='space-y-2'>
									<h1 className='text-left text-4xl font-semibold tracking-tight text-[var(--site-foreground)] sm:text-5xl md:text-6xl'>
										<Text text='page.resume.personal.name' />
									</h1>
									<p className='text-lg font-medium text-[var(--site-accent)] sm:text-xl'>
										<Text text='page.resume.personal.title' />
									</p>
								</div>
								<p className='max-w-3xl whitespace-pre-line text-sm leading-7 text-[var(--site-muted)] sm:text-base'>
									{t('page.resume.personal.about.content') as string}
								</p>
							</div>

							<div className='grid gap-3 text-sm text-[var(--site-muted)] sm:grid-cols-2'>
								<div className='flex items-center gap-3 rounded-lg border border-[var(--site-border)] bg-[var(--site-background)]/50 px-3 py-2.5'>
									<MapPin className='h-4 w-4 shrink-0 text-[var(--site-accent)]' />
									<span><Text text='page.resume.personal.location' /></span>
								</div>
								<a
									href='tel:+79028750246'
									className='flex items-center gap-3 rounded-lg border border-[var(--site-border)] bg-[var(--site-background)]/50 px-3 py-2.5 transition-colors hover:border-[var(--site-accent)]/40 hover:text-[var(--site-foreground)]'
								>
									<Phone className='h-4 w-4 shrink-0 text-[var(--site-accent)]' />
									<span><Text text='page.resume.personal.phone' /></span>
								</a>
								<a
									href={`mailto:${email}`}
									className='flex items-center gap-3 rounded-lg border border-[var(--site-border)] bg-[var(--site-background)]/50 px-3 py-2.5 transition-colors hover:border-[var(--site-accent)]/40 hover:text-[var(--site-foreground)]'
								>
									<Mail className='h-4 w-4 shrink-0 text-[var(--site-accent)]' />
									<span className='truncate'>{email}</span>
								</a>
								<a
									href={toHref(github, 'github')}
									target='_blank'
									rel='noreferrer'
									className='flex items-center gap-3 rounded-lg border border-[var(--site-border)] bg-[var(--site-background)]/50 px-3 py-2.5 transition-colors hover:border-[var(--site-accent)]/40 hover:text-[var(--site-foreground)]'
								>
									<Github className='h-4 w-4 shrink-0 text-[var(--site-accent)]' />
									<span className='truncate'>{displayUrl(github)}</span>
								</a>
							</div>

							<div className='flex flex-col gap-4 border-t border-[var(--site-border)] pt-5 sm:flex-row sm:items-center sm:justify-between'>
								<div className='space-y-1'>
									<p className='text-sm font-medium text-[var(--site-foreground)]'>
										<Text text='page.resume.download.title' />
									</p>
									<p className='text-xs text-[var(--site-muted)]'>
										<Text text='page.resume.printHint' />
									</p>
								</div>
								<ResumeDownloadButtons />
							</div>
						</div>
					</section>

					<section id='experience' className='space-y-5'>
						<h2 className={sectionTitleClass}>
							<Text text='page.resume.sections.experience' />
						</h2>
						<div className='space-y-4'>
							{experienceItems.map((experience) => (
								<article key={`${experience.company}-${experience.date}`} className={cardClass}>
									<div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
										<div className='space-y-2'>
											<h3 className='text-xl font-semibold text-[var(--site-foreground)]'>
												{experience.position}
											</h3>
											<div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--site-muted)]'>
												<span className='font-medium text-[var(--site-foreground)]/90'>
													{experience.company}
												</span>
												{experience.website && (
													<a
														href={experience.website}
														target='_blank'
														rel='noreferrer'
														className='inline-flex items-center gap-1 text-[var(--site-accent)] hover:underline'
													>
														{displayUrl(experience.website)}
														<ArrowUpRight className='h-3.5 w-3.5' />
													</a>
												)}
												{experience.location && <span>{experience.location}</span>}
											</div>
										</div>
										<span className='inline-flex w-fit rounded-md border border-[var(--site-border)] bg-[var(--site-muted)]/10 px-3 py-1 text-xs font-medium text-[var(--site-muted)]'>
											{experience.date}
										</span>
									</div>
									<p className={`mt-4 ${mutedClass}`}>{experience.description}</p>
									<div className='mt-5'>
										<h4 className='mb-3 text-sm font-semibold text-[var(--site-foreground)]'>
											<Text text='page.resume.sections.responsibilities' />
										</h4>
										<ul className='space-y-2 text-sm leading-6 text-[var(--site-muted)]'>
											{experience.responsibilities.map((item) => (
												<li key={item} className='flex gap-3'>
													<span
														aria-hidden='true'
														className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--site-accent)]/70'
													/>
													<span>{item}</span>
												</li>
											))}
										</ul>
									</div>
								</article>
							))}
						</div>
					</section>

					<section id='projects' className='space-y-5'>
						<h2 className={sectionTitleClass}>
							<Text text='page.resume.sections.projects' />
						</h2>
						<div className='grid gap-4 md:grid-cols-2'>
							{projects.map((project) => (
								<article key={project.title} className={`flex h-full flex-col ${cardClass}`}>
									<h3 className='text-lg font-semibold text-[var(--site-foreground)]'>
										{project.title}
									</h3>
									<p className={`mt-3 flex-1 ${mutedClass}`}>{project.description}</p>
									<a
										href={toHref(project.url, 'url')}
										target='_blank'
										rel='noreferrer'
										className='mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--site-accent)] hover:underline'
									>
										{displayUrl(project.url)}
										<ArrowUpRight className='h-3.5 w-3.5' />
									</a>
								</article>
							))}
						</div>
					</section>

					<section id='skills' className='space-y-5'>
						<h2 className={sectionTitleClass}>
							<Text text='page.resume.sections.skills.title' />
						</h2>
						<div className={cardClass}>
							<h3 className='mb-4 text-sm font-semibold text-[var(--site-foreground)]'>
								<Text text='page.resume.sections.skills.technical' />
							</h3>
							<div className='flex flex-wrap gap-2'>
								{technicalSkills.map((skill) => (
									<span
										key={skill}
										className='rounded-full border border-[var(--site-accent)]/20 bg-[var(--site-accent)]/10 px-3 py-1 text-sm font-medium text-[var(--site-accent)]'
									>
										{skill}
									</span>
								))}
							</div>
						</div>
					</section>

					<div className='grid gap-8 md:grid-cols-2'>
						<section id='education' className='space-y-5'>
							<h2 className={sectionTitleClass}>
								<Text text='page.resume.sections.education' />
							</h2>
							<div className={cardClass}>
								<div className='flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between'>
									<h3 className='text-lg font-semibold text-[var(--site-foreground)]'>
										<Text text='page.resume.education.education1.degree' />
									</h3>
									<span className='inline-flex w-fit rounded-md border border-[var(--site-border)] bg-[var(--site-muted)]/10 px-3 py-1 text-xs font-medium text-[var(--site-muted)]'>
										<Text text='page.resume.education.education1.date' />
									</span>
								</div>
								<p className='mt-3 font-medium text-[var(--site-foreground)]/90'>
									<Text text='page.resume.education.education1.institution' />
								</p>
								<p className={`mt-1 ${mutedClass}`}>
									<Text text='page.resume.education.education1.program' />
								</p>
							</div>
						</section>

						<section id='languages' className='space-y-5'>
							<h2 className={sectionTitleClass}>
								<Text text='page.resume.sections.languages' />
							</h2>
							<div className={cardClass}>
								<div className='space-y-4'>
									{languages.map((language) => (
										<div
											key={language.name}
											className='flex items-center justify-between gap-4 border-b border-[var(--site-border)] pb-3 last:border-0 last:pb-0'
										>
											<span className='font-medium text-[var(--site-foreground)]'>
												{language.name}
											</span>
											<span className='rounded-md bg-[var(--site-muted)]/10 px-3 py-1 text-sm text-[var(--site-muted)]'>
												{language.level}
											</span>
										</div>
									))}
								</div>
							</div>
						</section>
					</div>

					<section id='contacts' className='space-y-5'>
						<h2 className={sectionTitleClass}>
							<Text text='page.resume.contactsTitle' />
						</h2>
						<div className='grid gap-4 sm:grid-cols-3'>
							<a
								href={toHref(telegram, 'telegram')}
								target='_blank'
								rel='noreferrer'
								className={`group relative ${cardClass} transition-colors hover:border-[var(--site-accent)]/40 p-3!`}
							>
								<ArrowUpRight className='absolute top-5 right-5 h-4 w-4 text-[var(--site-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
								<div className='flex  gap-4'>
									<Send className='translate-y-2 h-5 w-5 text-[var(--site-accent)]' />
									<div>
											<p className='text-xs font-medium uppercase tracking-wide text-[var(--site-muted)]'>
											<Text text='page.resume.sections.links.telegram' />
										</p>
										<p className='mt-1 truncate text-sm font-medium text-[var(--site-foreground)]'>
											{displayUrl(telegram)}
										</p>
									</div>
								</div>
							</a>
							<a
								href={toHref(email, 'mail')}
								className={`group relative ${cardClass} transition-colors hover:border-[var(--site-accent)]/40 p-3!`}
							>
								<ArrowUpRight className='absolute top-5 right-5 h-4 w-4 text-[var(--site-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
								<div className='flex  gap-4'>
									<Mail className='translate-y-2 h-5 w-5 text-[var(--site-accent)]' />
									<div>
										<p className='text-xs font-medium uppercase tracking-wide text-[var(--site-muted)]'>
											<Text text='page.resume.sections.links.email' />
										</p>
										<p className='mt-1 truncate text-sm font-medium text-[var(--site-foreground)]'>
											{email}
										</p>
									</div>
								</div>
							</a>
							<a
								href={toHref(github, 'github')}
								target='_blank'
								rel='noreferrer'
								className={`group relative ${cardClass} transition-colors hover:border-[var(--site-accent)]/40 p-3!`}
							>
								<ArrowUpRight className='absolute top-5 right-5 h-4 w-4 text-[var(--site-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
								<div className='flex  gap-4'>
									<Github className='translate-y-2 h-5 w-5 text-[var(--site-accent)]' />
									<div>
										<p className='text-xs font-medium uppercase tracking-wide text-[var(--site-muted)]'>
											<Text text='page.resume.sections.links.github' />
										</p>
										<p className='mt-1 truncate text-sm font-medium text-[var(--site-foreground)]'>
											{displayUrl(github)}
										</p>
									</div>
								</div>	
							</a>
						</div>
					</section>
				</div>

				<aside className='hidden lg:block'>
					<div className='sticky top-28 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]/50 p-4'>
						<p className='mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--site-muted)]'>
							<Text text='page.resume.summaryLabel' />
						</p>
						<ArticleNav
							className='static max-w-none translate-x-0'
							targetSelect='.resume-content'
						/>
					</div>
				</aside>
			</div>
		</main>
	);
}
