'use client';

import { Text } from '@/components/ui/text-client';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';
import { downloadFile } from '@/helpers/file';
import { FileText, Image as ImageIcon, Printer } from 'lucide-react';
import { toast } from 'sonner';

export function ResumeDownloadButtons() {
	const { dict } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;

	const handlePdfDownload = () => {
		downloadFile('/media/resume/resume.pdf', 'resume.pdf');
		toast(t('page.resume.download.pdfToast', 'PDF resume downloaded'));
	};

	const handleImageDownload = () => {
		downloadFile('/media/resume/resume.jpg', 'resume.jpg');
		toast(t('page.resume.download.imageToast', 'JPG resume downloaded'));
	};

	return (
		<div className='flex flex-wrap gap-3 print:hidden'>
			<button
				onClick={handlePdfDownload}
				className='inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
			>
				<FileText className='h-4 w-4' />
				<Text text='page.resume.download.pdf' />
			</button>
			<button
				onClick={handleImageDownload}
				className='inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted'
			>
				<ImageIcon className='h-4 w-4' />
				<Text text='page.resume.download.image' />
			</button>
			<button
				onClick={() => window.print()}
				className='inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted'
			>
				<Printer className='h-4 w-4' />
				<Text text='page.resume.print' />
			</button>
		</div>
	);
}
