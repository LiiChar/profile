'use client';
import { cn } from '@/lib/utils';
import React, { useEffect, useState, useRef } from 'react';
import { useDictionary } from '@/stores/lang/langProvider';
import { getFromDict } from '@/helpers/i18n-client';

export type ArticleNavProps = {
	targetSelect: string;
	heading?: string;
	deep?: number;
} & React.HTMLAttributes<HTMLDivElement>;

type ArticleNav = {
	id: string;
	title: string;
	level: number;
	height: number;
	children: ArticleNav[];
	element: HTMLElement | null;
};

const getHeaders = (root: Element): ArticleNav[] => {
	const headers: ArticleNav[] = [];
	const headerElements = Array.from(
		root.querySelectorAll<HTMLElement>('h2, h3, h4, h5, h6')
	);

	if (headerElements.length === 0) return [];

	const stack: ArticleNav[] = [];

	headerElements.forEach((header, i) => {
		if (!header.id) {
			header.id = header.textContent?.trim() || Date.now().toString();
		}

		const level = Number(header.tagName.slice(1));

		const nextHeader = headerElements[i + 1];

		// Считаем "вес" секции — расстояние до следующего заголовка того же или более высокого уровня
		let sectionEnd = nextHeader;
		if (sectionEnd) {
			let temp = sectionEnd;
			while (temp && Number(temp.tagName.slice(1)) > level) {
				temp =
					headerElements[headerElements.indexOf(temp as HTMLElement) + 1] ||
					null;
			}
			sectionEnd = temp || document.body;
		} else {
			sectionEnd = document.body;
		}

		const height =
			sectionEnd.getBoundingClientRect().top -
			header.getBoundingClientRect().top;
		const relativeWeight = Math.log(Math.abs(height) + 100);

		const node: ArticleNav = {
			id: header.id,
			title: header.textContent?.trim() || '',
			level,
			height: relativeWeight,
			element: header,
			children: [],
		};

		while (stack.length && stack[stack.length - 1].level >= level) {
			stack.pop();
		}

		if (stack.length === 0) {
			headers.push(node);
		} else {
			stack[stack.length - 1].children.push(node);
		}
		stack.push(node);
	});

	return headers;
};

	const RenderTree = ({
	items,
	activeId,
	onClick,
	level = 0,
}: {
	items: ArticleNav[];
	activeId: string;
	onClick: (id: string) => (e: React.MouseEvent) => void;
	level?: number;
}) => {
	return (
		<div>
			{items.map(item => (
				<div key={item.id} id={`nav-${item.id.replace(/"/g, '')}`}>
					<a
						href={`#${item.id}`}
						onClick={onClick(item.id)}
						className={cn(
							'block text-sm leading-tight text-[var(--site-muted)] hover:text-[var(--site-foreground)] transition-colors duration-150 border-l-2 border-transparent py-1.5 pl-3 no-underline',
							item.id === activeId && 'text-[var(--site-foreground)] font-medium border-[var(--site-accent)]'
						)}
						style={{ paddingLeft: `${level * 10 + 8}px` }}
					>
						{item.title}
					</a>
					{item.children.length > 0 && (
						<RenderTree
							items={item.children}
							activeId={activeId}
							onClick={onClick}
							level={level + 1}
						/>
					)}
				</div>
			))}
		</div>
	);
};

export default function ArticleNav({ targetSelect, ...attr }: ArticleNavProps) {
	const [articles, setArticles] = useState<ArticleNav[]>([]);
	const [activeId, setActiveId] = useState('');
	const headersRef = useRef<HTMLElement[]>([]);
	const activeIdRef = useRef('');
	const { dict } = useDictionary();
	const noHeadingsLabel = (getFromDict(dict, 'common.noHeadings') as string) || 'No headings';

	useEffect(() => {
		const rootNode = document.querySelector(targetSelect);
		if (!rootNode) return;

		const tree = getHeaders(rootNode);
		setArticles(tree);

		const headers = Array.from(
			rootNode.querySelectorAll<HTMLElement>('h2, h3, h4, h5, h6')
		).filter(h => h.id);
		headersRef.current = headers;

		const updateActiveHeader = () => {
			if (headers.length === 0) return;

			const scrollEl = document.documentElement;
			const scrollable = scrollEl.scrollHeight - window.innerHeight;
			if (scrollable > 0) {
				const rootRect = rootNode.getBoundingClientRect();
				const lastHeader = headers[headers.length - 1];
				if (rootRect.bottom <= window.innerHeight + 4 && lastHeader) {
					if (lastHeader.id !== activeIdRef.current) {
						activeIdRef.current = lastHeader.id;
						setActiveId(lastHeader.id);
					}
					return;
				}
			}

			let closest: HTMLElement | null = null;
			let minDistance = Infinity;

			headers.forEach(header => {
				const rect = header.getBoundingClientRect();
				const distance = Math.abs(rect.top);

				// Учитываем только заголовки выше или чуть ниже верха экрана
				if (rect.top <= window.innerHeight * 0.3 && distance < minDistance) {
					minDistance = distance;
					closest = header;
				}
			});

			// Если ничего не найдено выше центра — берём первый видимый
			if (!closest) {
				for (const header of headers) {
					const rect = header.getBoundingClientRect();
					if (rect.top >= 0 && rect.top < window.innerHeight) {
						closest = header;
						break;
					}
				}
			}

			if (closest && closest.id !== activeIdRef.current) {
				activeIdRef.current = closest.id;
				setActiveId(closest.id);
			}
		};

		// Начальное обновление
		updateActiveHeader();

		// Отслеживаем скролл с дебаунсом
		let ticking = false;
		const handleScroll = () => {
			if (!ticking) {
				requestAnimationFrame(() => {
					updateActiveHeader();
					ticking = false;
				});
				ticking = true;
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', updateActiveHeader);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', updateActiveHeader);
		};
	}, [targetSelect]);

	const handleClick = (id: string) => (e: React.MouseEvent) => {
		e.preventDefault();
		const el = document.getElementById(id);
		if (!el) return;

		el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		history.replaceState(null, '', `#${id}`);
		activeIdRef.current = id;
		setActiveId(id);
	};

	return (
		<aside
			{...attr}
			className={cn('article-nav max-w-64 shrink-0', attr.className)}
		>
			<nav className='relative max-h-[calc(100vh-10rem)] overflow-y-auto border-l border-[var(--site-border)] scrollbar-transparent'>
				{articles.length > 0 ? (
					<RenderTree
						items={articles}
						activeId={activeId}
						onClick={handleClick}
					/>
				) : (
					<p className='text-sm text-muted-foreground pl-4'>{noHeadingsLabel}</p>
				)}

			</nav>
		</aside>
	);
}
