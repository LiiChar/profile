'use client';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { getDate } from '@/helpers/date';
import Link from 'next/link';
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
import { BlogWithUser } from '@/types/blog';
import { MarkdownEditor } from '../ui/markdown-editor';
import { toast } from 'sonner';
import { updateBlog } from '@/action/blog/update';
import { useRouter } from 'next/navigation';
import { ImageUpload } from '../ui/image-upload';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

const createFormSchema = (t: (key: string, fallback: string) => string) =>
	z.object({
		title: z.string().min(2, {
			message: t('blog.update.validation.titleMin', 'Title must be at least 2 characters'),
		}),
		content: z.string().min(10, {
			message: t('blog.update.validation.contentMin', 'Content must be at least 10 characters'),
		}),
		image: z.string().optional(),
	});

export const BlogUpdatePage = ({ blog }: { blog: BlogWithUser }) => {
	const { content, user, title, createdAt, tags } = blog;
	const router = useRouter();
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const formSchema = createFormSchema(t);
	type FormValues = z.infer<typeof formSchema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			title,
			content,
		},
	});

	async function onSubmit(values: FormValues) {
		try {
			await updateBlog(
				{
					...values,
					userId: blog.userId,
					id: blog.id,
				},
				lang,
			);

			toast.success(t('blog.update.success', 'Article updated'));
			router.push(`/blog/${blog.id}`);
		} catch (error) {
			if (error instanceof Error) {
				toast.error(error.message);
			}
		}
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='mt-4'>
				<Card className='max-w-3xl mx-auto my-8 border-none shadow-lg bg-transparent'>
					<CardHeader className='px-4 sm:px-6 lg:px-8'>
						<FormField
							control={form.control}
							name='title'
							render={({ field }) => (
								<FormItem className='w-full mb-4'>
									<FormControl className='w-full'>
										<div
											contentEditable
											className='!text-5xl text-center font-bold  my-10 w-full !bg-transparent border-0'
											onInput={e =>
												form.setValue('title', e.currentTarget.innerText)
											}
											{...field}
										>
											{field.value}
										</div>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<div className='flex w-full justify-between items-center mt-4 gap-4'>
							<div className='flex text-nowrap items-center space-x-2  text-foreground/60 text-sm'>
								<span>{user.name}</span>
								<span>·</span>
								<time dateTime={createdAt}>{getDate(createdAt, lang)}</time>
							</div>
							<Separator className='px-3' />
						</div>
					</CardHeader>

					<FormField
						control={form.control}
						name='image'
						render={({ field }) => (
							<FormItem className='px-4 sm:px-6 lg:px-8 mb-6'>
								<FormControl>
									<ImageUpload
										inlinePreview={true}
										defaultImage={field.value || undefined}
										onSelect={base64 => {
											form.setValue('image', base64 ?? '');
										}}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<CardContent className='px-4 sm:px-6 lg:px-8'>
						<div className='prose prose-lg max-w-none '>
							<FormField
								control={form.control}
								name='content'
								render={({ field }) => (
									<FormItem className='w-full mb-4'>
										<FormControl className='w-full'>
											<MarkdownEditor
												placeholder={t('blog.update.contentPlaceholder', 'Enter the article content')}
												className='w-full'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</CardContent>

					{tags && (
						<div className='flex gap-3 px-8 items-center text-sm mt-auto'>
							<div className='flex gap-1 text-foreground/60'>
								{tags
									.split(',')
									.map(tag => tag.trim())
									.filter(Boolean)
									.map((tag, i, arr) => (
										<div key={tag} className='flex gap-1'>
											<Link href={`/blog/tag/` + tag} className='text-nowrap'>
												{tag}
											</Link>
											{i !== arr.length - 1 && (
												<Separator orientation='vertical' />
											)}
										</div>
									))}
							</div>
							<Separator />
						</div>
					)}

					<div className='flex justify-end px-4 sm:px-6 lg:px-8 pb-6'>
						<Button type='submit'>{t('blog.update.save', 'Save')}</Button>
					</div>
				</Card>
			</form>
		</Form>
	);
};
