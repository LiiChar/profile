'use server';

import nodemailer from 'nodemailer';
import { createServerTranslator } from '@/helpers/i18n-server';
import { Lang } from '@/types/i18n';

type SendMailData = {
	name: string;
	message: string;
};

export const sendMail = async ({ message, name }: SendMailData, lang: Lang = 'ru') => {
	const t = await createServerTranslator(lang);

	const transporter = nodemailer.createTransport({
		host: 'smtp.yandex.ru',
		port: 465,
		secure: true, // true for 465, false for other ports
		auth: {
			user: process.env.YANDEX_USERNAME,
			pass: process.env.YANDEX_PASSWORD,
		},
	});

	if (message === '' || name === '') {
		throw new Error(t('error.email.fieldsEmpty', 'Fields cannot be empty'));
	}

	try {
		await transporter.sendMail({
			from: 'yura22875@yandex.com',
			to: 'yura22875@yandex.com',
			subject: t('error.email.subject', 'New message from your site from: ') + name,
			html: `
			<h3>${t('error.email.heading', 'Message from ')}${name}:</h3>
			${message}
			`,
		});
		return 'Email has been sended';
	} catch (error) {
		console.error('[SEND EMAIL ERROR]', error);
		throw new Error(t('error.email.sendFailed', 'Failed to send the email'));
	}
};
