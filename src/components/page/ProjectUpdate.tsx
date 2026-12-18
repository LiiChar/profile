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
	FormMessage,
} from '@/components/ui/form';
import { toast } from 'sonner';
import { updateProject } from '@/action/project/update';
import { useRouter } from 'next/navigation';
import { ProjectWithUser } from '@/types/project';
import { MarkdownEditor } from '@/components/ui/markdown-editor';
import { getDate } from '@/helpers/date';
import { validateUrl } from '@/helpers/url';
import { cn } from '@/lib/utils';
import { ImageUpload } from '../ui/image-upload';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

const createFormSchema = (t: (key: string, fallback: string) => string) =>
	z.object({
		title: z
			.string()
			.min(2, { message: t('project.update.validation.titleMin', 'Title must be at least 2 characters') }),
		image: z.string().optional(),
		author: z.string().min(1, { message: t('project.update.authorRequired', 'Author is required') }),
		repoName: z.string().optional(),
		url: z.string().optional(),
		description: z.string().optional(),
		content: z
			.string()
			.min(10, { message: t('project.update.validation.contentMin', 'Description must be at least 10 characters') }),
		lang: z.any().optional(),
		gallery: z.any().optional(),
		tags: z.string().optional(),
	});

export const ProjectUpdatePage = ({
	project,
}: {
	project: ProjectWithUser;
}) => {
	const router = useRouter();
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const formSchema = createFormSchema(t);
	type FormValues = z.infer<typeof formSchema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			title: project.title,
			image: project.image || '',
			author: project.author || 'LiiChar',
			repoName: project.repoName || '',
			url: project.url || '',
			description: project.description || '',
			content: project.content,
			lang: project.lang || {},
			gallery: project.gallery || [],
			tags: project.tags || '',
		},
	});

	async function onSubmit(values: FormValues) {
		try {
			await updateProject(
				{
					...values,
					id: project.id,
					userId: project.userId,
				},
				lang,
			);
			toast.success(t('project.update.success', 'Project updated'));
			router.push(`/projects/${project.id}`);
		} catch (error) {
			if (error instanceof Error) toast.error(error.message);
		}
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='mt-4'>
				<Card className='max-w-5xl mx-auto my-8 border-none shadow-lg bg-transparent'>
					<CardHeader className='px-4 sm:px-6 lg:px-8'>
						<FormField
							control={form.control}
							name='url'
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<div className='relative'>
											{validateUrl(field.value) && (
												<iframe
													src={field.value}
													className='w-full h-full aspect-video rounded-md border'
												/>
											)}
											<input
												placeholder={t('project.update.urlPlaceholder', 'Project URL')}
												className={cn(
													'w-full p-2 border rounded',
													validateUrl(field.value) &&
														'absolute ml-4 w-[calc(100%-32px)] bg-background bottom-4 z-30'
												)}
												{...field}
											/>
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
								<FormItem className='my-14'>
									<FormControl>
										<input
											className='text-4xl font-bold w-full text-center bg-transparent outline-none'
											placeholder={t('project.update.titlePlaceholder', 'Project name')}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<div className='flex justify-between items-center text-sm text-foreground/60 gap-3 mt-2'>
							<span className='text-nowrap'>
								{project.user.name} • {getDate(project.createdAt, lang)}
							</span>
							<Separator />
						</div>
					</CardHeader>

					<CardContent className='px-4 sm:px-6 lg:px-8 space-y-6'>
						<FormField
							control={form.control}
							name='image'
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<ImageUpload onSelect={field.onChange} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='author'
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<input
											placeholder={t('project.update.authorPlaceholder', 'Author')}
											className='w-full p-2 border rounded'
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
									<FormControl>
										<input
											placeholder={t('project.update.repoPlaceholder', 'GitHub repository name')}
											className='w-full p-2 border rounded'
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='description'
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<textarea
											placeholder={t('project.update.descriptionPlaceholder', 'Short description')}
											className='w-full p-2 border rounded'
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
									<FormControl>
										<MarkdownEditor
											placeholder={t('project.update.contentPlaceholder', 'Full description')}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='lang'
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<textarea
											placeholder={t('project.update.langJsonPlaceholder', 'Translations JSON')}
											className='w-full p-2 border rounded font-mono text-sm'
											rows={4}
											value={JSON.stringify(field.value, null, 2)}
											onChange={e => {
												try {
													form.clearErrors('lang');
													field.onChange(JSON.parse(e.target.value));
												} catch {
													form.setError('lang', {
														message: t('project.update.invalidJson', 'Invalid JSON'),
													});
												}
											}}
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
									<FormControl>
										<input
											placeholder={t('project.update.tagsPlaceholder', 'Tags (comma separated)')}
											className='w-full p-2 border rounded'
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</CardContent>

					<div className='flex justify-end px-8 pb-6'>
						<Button type='submit'>{t('project.update.save', 'Save')}</Button>
					</div>
				</Card>
			</form>
		</Form>
	);
};
