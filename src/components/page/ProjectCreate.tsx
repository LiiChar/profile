'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { createProject } from '@/action/project/create';
import { useRouter } from 'next/navigation';
import { MarkdownEditor } from '@/components/ui/markdown-editor';
import { getDate } from '@/helpers/date';
import { validateUrl } from '@/helpers/url';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import {
	FolderKanban,
	Link2,
	Image as ImageIcon,
	User,
	Github,
	FileText,
	Hash,
	Loader2,
	Rocket,
	ExternalLink
} from 'lucide-react';
import { useState } from 'react';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

const createFormSchema = (t: (key: string, fallback: string) => string) =>
	z.object({
		title: z
			.string()
			.min(2, { message: t('project.create.validation.titleMin', 'Title must be at least 2 characters') }),
		image: z.string().optional(),
		author: z.string().optional(),
		repoName: z.string().optional(),
		url: z.string().optional(),
		description: z.string().optional(),
		content: z
			.string()
			.min(10, { message: t('project.create.validation.contentMin', 'Description must be at least 10 characters') }),
		tags: z.string().optional(),
	});

export const ProjectCreatePage = () => {
	const router = useRouter();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const formSchema = createFormSchema(t);
	type FormValues = z.infer<typeof formSchema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			title: '',
			image: '',
			author: 'LiiChar',
			repoName: '',
			url: '',
			description: '',
			content: '',
			tags: '',
		},
	});

	async function onSubmit(values: FormValues) {
		setIsSubmitting(true);
		try {
			const newProject = await createProject(
				{
					...values,
					userId: 1,
				},
				lang,
			);
			toast.success(t('project.create.toast.success', 'Project created successfully'));
			router.push(`/projects/${newProject.id}`);
		} catch (error) {
			if (error instanceof Error) toast.error(error.message);
		} finally {
			setIsSubmitting(false);
		}
	}

	const watchUrl = form.watch('url');
	const watchImage = form.watch('image');
	const watchTitle = form.watch('title');
	const watchContent = form.watch('content');

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='mt-4'>
				<Card className='max-w-4xl mx-auto my-8 border border-border/50 shadow-xl bg-card/50 backdrop-blur-sm'>
					<div className='px-6 pt-6 pb-4 border-b border-border/50'>
						<div className='flex items-center gap-3'>
							<div className='p-2 rounded-lg bg-primary/10'>
								<FolderKanban className='w-5 h-5 text-primary' />
							</div>
							<div>
								<h1 className='text-xl font-semibold'>{t('project.create.title', 'New Project')}</h1>
								<p className='text-sm text-muted-foreground'>
									{t('project.create.subtitle', 'Add a new project to your portfolio')}
								</p>
							</div>
						</div>
					</div>

					<CardHeader className='px-6 pt-6'>
						<FormField
							control={form.control}
							name='url'
							render={({ field }) => (
								<FormItem className='mb-6'>
									<FormLabel className='flex items-center gap-2 text-sm font-medium'>
										<Link2 className='w-4 h-4' />
										{t('project.create.urlLabel', 'Project link')}
									</FormLabel>
									<FormControl>
										<div className='space-y-3'>
											<Input
												placeholder={t('project.create.urlPlaceholder', 'https://example.com')}
												className='bg-background/50'
												{...field}
											/>
											{validateUrl(watchUrl) && (
												<div className='relative rounded-lg overflow-hidden border border-border/50'>
													<iframe
														src={watchUrl}
														className='w-full aspect-video'
														title={t('project.create.previewTitle', 'Project preview')}
													/>
													<a
														href={watchUrl}
														target='_blank'
														rel='noopener noreferrer'
														className='absolute top-2 right-2 p-2 bg-background/80 backdrop-blur-sm rounded-md hover:bg-background transition-colors'
													>
														<ExternalLink className='w-4 h-4' />
													</a>
												</div>
											)}
										</div>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='title'
							render={({ field }) => (
								<FormItem className='mb-6'>
									<FormControl>
										<Input
											className='h-14 text-center text-2xl sm:text-3xl lg:text-4xl font-bold bg-transparent border-none focus-visible:ring-0 placeholder:text-muted-foreground/50'
											placeholder={t('project.create.titlePlaceholder', 'Project name...')}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<div className='flex justify-between items-center text-sm text-foreground/60 gap-3'>
							<span className='text-nowrap font-medium'>
								LiiChar • {getDate(new Date().toISOString(), lang)}
							</span>
							<Separator className='flex-1' />
						</div>
					</CardHeader>

					<CardContent className='px-6 space-y-6'>
						<FormField
							control={form.control}
							name='image'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='flex items-center gap-2 text-sm font-medium'>
										<ImageIcon className='w-4 h-4' />
										{t('project.create.imageLabel', 'Project cover')}
									</FormLabel>
									<FormControl>
										<div className='space-y-3'>
											<Input
												placeholder={t('project.create.imagePlaceholder', 'https://example.com/image.jpg')}
												className='bg-background/50'
												{...field}
											/>
											{watchImage && (
												<div className='relative rounded-lg overflow-hidden border border-border/50'>
													<Image
														src={watchImage}
														alt={t('project.create.coverAlt', 'Project cover')}
														width={800}
														height={400}
														className='w-full h-auto object-cover'
													/>
												</div>
											)}
										</div>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='author'
								render={({ field }) => (
									<FormItem>
										<FormLabel className='flex items-center gap-2 text-sm font-medium'>
											<User className='w-4 h-4' />
											{t('project.create.authorLabel', 'Author')}
										</FormLabel>
										<FormControl>
											<Input
												placeholder={t('project.create.authorPlaceholder', 'Your name')}
												className='bg-background/50'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name='repoName'
								render={({ field }) => (
									<FormItem>
										<FormLabel className='flex items-center gap-2 text-sm font-medium'>
											<Github className='w-4 h-4' />
											{t('project.create.repoLabel', 'GitHub repository')}
										</FormLabel>
										<FormControl>
											<Input
												placeholder={t('project.create.repoPlaceholder', 'username/repo-name')}
												className='bg-background/50'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<FormField
							control={form.control}
							name='description'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='flex items-center gap-2 text-sm font-medium'>
										<FileText className='w-4 h-4' />
										{t('project.create.descriptionLabel', 'Short description')}
									</FormLabel>
									<FormControl>
										<textarea
											placeholder={t('project.create.descriptionPlaceholder', 'Describe the project in a few sentences...')}
											className={cn(
												'w-full min-h-[80px] resize-none rounded-lg p-3 text-sm',
												'bg-background/50 border border-border/50',
												'placeholder:text-muted-foreground/60',
												'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50',
												'transition-all duration-200'
											)}
											rows={3}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='content'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-sm font-medium'>
										{t('project.create.contentLabel', 'Full project description')}
									</FormLabel>
									<FormControl>
										<MarkdownEditor
											placeholder={t('project.create.contentPlaceholder', 'Tell more about the project, technologies used, implementation details...')}
											className='min-h-[200px]'
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='tags'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='flex items-center gap-2 text-sm font-medium'>
										<Hash className='w-4 h-4' />
										{t('project.create.tagsLabel', 'Technologies and tags')}
									</FormLabel>
									<FormControl>
										<Input
											placeholder={t('project.create.tagsPlaceholder', 'react, nextjs, typescript, tailwind...')}
											className='bg-background/50'
											{...field}
										/>
									</FormControl>
									<p className='text-xs text-muted-foreground'>
										{t('project.create.tagsHint', 'Separate tags with commas')}
									</p>
									<FormMessage />
								</FormItem>
							)}
						/>
					</CardContent>

					<div className='px-6 py-4 border-t border-border/50 bg-muted/30 rounded-b-xl'>
						<div className='flex items-center justify-between'>
							<p className='text-sm text-muted-foreground'>
								{watchTitle && watchContent ? (
									<span className='text-green-500'>
										✓ {t('project.create.readyToPublish', 'Ready to publish')}
									</span>
								) : (
									<span>{t('project.create.fillRequired', 'Fill in required fields')}</span>
								)}
							</p>
							<Button
								type='submit'
								disabled={isSubmitting}
								className='gap-2'
							>
								{isSubmitting ? (
									<>
										<Loader2 className='w-4 h-4 animate-spin' />
										{t('project.create.creating', 'Creating...')}
									</>
								) : (
									<>
										<Rocket className='w-4 h-4' />
										{t('project.create.button', 'Publish')}
									</>
								)}
							</Button>
						</div>
					</div>
				</Card>
			</form>
		</Form>
	);
};
