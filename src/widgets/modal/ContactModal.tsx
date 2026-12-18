'use client';

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { ReactNode } from 'react';
import { ContactForm } from '../form/ContactForm';
import { cn } from '@/lib/utils';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

type ContactModalProps = {
	children?: ReactNode;
} & React.ComponentProps<'div'>;

export function ContactModal({ children, ...attr }: ContactModalProps) {
	const { dict } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent {...attr} className={cn('', attr.className)}>
				<DialogHeader>
					<DialogTitle>{t('contact.modalTitle', 'Send a message')}</DialogTitle>
					<DialogDescription className='leading-5'>
						{t('contact.modalDescription', 'Send a message by email; you will get a reply shortly.')}
					</DialogDescription>
				</DialogHeader>
				<ContactForm />
			</DialogContent>
		</Dialog>
	);
}
