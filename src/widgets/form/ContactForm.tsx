'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from '@/components/ui/form';
import { InputLabel } from '@/components/ui/input-label';
import { TextareaLabel } from '@/components/ui/TextareaLabel';
import { sendMail } from '@/action/email/send';
import { Captcha } from '@/components/form/captcha';
import { verifyCaptcha } from '@/action/captcha/hCaptcha';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

const createFormSchema = (t: (key: string, fallback: string) => string) =>
	z.object({
		name: z.string().min(2, {
			message: t(
				'contact.validation.nameMin',
				'Name must be at least 2 characters',
			),
		}),
		message: z.string().min(10, {
			message: t(
				'contact.validation.messageMin',
				'Message must be at least 10 characters',
			),
		}),
		hcaptcha: z
			.string()
			.min(1, t('contact.validation.captchaRequired', 'Please confirm that you are not a robot')),
	});

export function ContactForm() {
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const formSchema = createFormSchema(t);
	type FormValues = z.infer<typeof formSchema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			message: '',
		},
	});

	async function onSubmit(values: FormValues) {
		let verify = false;
		try {
			verify = await verifyCaptcha(values.hcaptcha);
		} catch (error) {
			if (error instanceof Error) {
				verify = true;
			}
		}
		if (!verify) {
			form.setError('hcaptcha', {
				message: t(
					'contact.validation.captchaError',
					'Captcha verification failed, please try again',
				),
			});
			return;
		}

		try {
			await sendMail(values, lang);
			toast.success(t('contact.success', 'Message sent'));
		} catch (error) {
			toast.error(t('common.error', 'An error occurred'));
		}
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='mt-4'>
				<FormField
					control={form.control}
					name='name'
					render={({ field }) => (
						<FormItem className='w-full mb-4'>
							<FormControl className='w-full'>
								<InputLabel
									placeholder={t('contact.namePlaceholder', 'Enter your name')}
									required
									type='text'
									label={t('contact.nameLabel', 'Name')}
									className='w-full'
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name='message'
					render={({ field }) => (
						<FormItem className='w-full'>
							<FormControl className='w-full'>
								<TextareaLabel
									placeholder={t('contact.messagePlaceholder', 'Enter your message')}
									required
									label={t('contact.messageLabel', 'Message')}
									className='w-full min-h-[100px]'
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name='hcaptcha'
					render={() => (
						<FormItem className='mt-4'>
							<FormControl>
								<Captcha
									onVerify={token => {
										form.setValue('hcaptcha', token);
									}}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<Button type='submit' className='mt-4'>
					{t('contact.submit', 'Send')}
				</Button>
			</form>
		</Form>
	);
}
