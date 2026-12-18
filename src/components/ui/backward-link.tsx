import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Text } from "./text-server";

type BackwardLinkProps = {
	href: string;
} & React.HTMLAttributes<HTMLAnchorElement>;

export const BackwardLink = ({ href, ...attr }: BackwardLinkProps) => {
	return (
		<Link
			{...attr}
			href={href}
			className='
				inline-flex w-fit items-center gap-2 rounded-md
				border border-[var(--site-border)]
				px-3 py-2 text-sm font-medium
				text-[var(--site-muted)]
				transition-colors duration-200
				hover:border-[var(--site-accent)]/40
				hover:text-[var(--site-foreground)]
				focus-visible:outline-none focus-visible:ring-2
				focus-visible:ring-[var(--site-accent)]
			'
		>
			<ArrowLeft className='h-4 w-4' />
			<span><Text text='common.back' /></span>
		</Link>
	);
};
