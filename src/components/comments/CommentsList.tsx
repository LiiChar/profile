'use client';

import type { CommentWithUser } from '@/types/comments';
import { CommentsCard } from './CommentsCard';
import { CommentTextarea } from './CommentsTextarea';
import { HTMLAttributes } from 'react';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export const CommentsList = ({
	comments,
	blogId,
	currentUserId,
	...attr
}: {
	comments: CommentWithUser[];
	blogId: number;
	currentUserId?: number;
} & HTMLAttributes<HTMLDivElement>) => {
	const { dict } = useDictionary();
	const emptyPrompt = (getFromDict(dict, 'comments.emptyPrompt') as string) || '';
	return (
		<div {...attr}>
			{currentUserId && (
				<CommentTextarea blogyId={blogId} userId={currentUserId} />
			)}
			<div className='flex flex-col gap-4 mt-3'>
				{comments &&
					Array.isArray(comments) &&
					comments.map(c => <CommentsCard key={c.id} comment={c} />)}
				{currentUserId && comments.length == 0 && (
					<div className='text-sm text-muted-foreground py-2'>
						{emptyPrompt}
					</div>
				)}
			</div>
		</div>
	);
};
