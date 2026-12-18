'use client'
import { Text } from 'lucide-react';
import { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { Dropdown } from '../ui/dropdown';
import { Button } from '../ui/button';
import { chat } from '@/action/generate';
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';

type GenerateIconProps = {
	children: React.ReactNode;
	context?: string;
	handleGenerate: (res: string) => void;
} & React.HTMLAttributes<HTMLDivElement>;

export const GenerateIcon = ({
	children,
	handleGenerate,
	className,
	...attr
}: GenerateIconProps) => {
	const [text, setText] = useState('');
	const [loading, setLoading] = useState(false);
	const { dict, lang } = useDictionary();
	const t = (key: string, fallback: string) =>
		(getFromDict(dict, key) as string) || fallback;


	const onGenerate = async () => {
		try {
			setLoading(true);

			const res = await chat(text, 'google', lang);

			handleGenerate(res);
		} catch (err) {
			console.error('GigaChat error:', err);
			handleGenerate(t('generate.error', 'Failed to generate.'));
		} finally {
			setLoading(false);
			setText('');
		}
	};

	return (
		<div  {...attr} className={cn('relative', className)}>
			{children}

				<Dropdown align='center' className='mx-2' trigger={<Text size={'17'} className='cursor-pointer  absolute left-2 bottom-2' />}>
					<div className='p-1'>
						<Textarea
							value={text}
							onChange={e => setText(e.target.value)}
							placeholder={t('generate.placeholder', 'Enter text...')}
						/>

						<Button
							disabled={loading}
							onClick={onGenerate}
							className='mt-2 w-full py-1 text-sm  rounded-md'
						>
							{loading
								? t('generate.loading', 'Generating...')
								: t('generate.button', 'Generate')}
						</Button>
					</div>
				</Dropdown>

		</div>
	);
};
