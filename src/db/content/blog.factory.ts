import { dbFactory } from '.';
import { blogs, BlogType } from '../tables/blog';

type BlogFactoryInsert = Pick<
	BlogType,
	'content' | 'tags' | 'title' | 'userId'
> & Partial<Pick<BlogType, 'lang'>>;

export const blogFactory = async (content: BlogFactoryInsert[]) => {
	await dbFactory.insert(blogs).values(content);
};

export const blogFactoryReset = async () => {
	await dbFactory.delete(blogs).execute();
};

export const runBlogFactory = async () => {
	console.log('Starting BlogFactory migration');
	await blogFactory(blogContent);
	console.log(' - BlogFactory migration finished', '\n');
};

type BlogFactoryBilingual = {
	en: { title: string; tags: string; content: string };
};

const createBlog = (
	ru: Omit<BlogFactoryInsert, 'lang'>,
	en: BlogFactoryBilingual['en'],
): BlogFactoryInsert => ({
	...ru,
	lang: { en },
});

export const blogContent: BlogFactoryInsert[] = [
	createBlog(
		{
			title: 'Как находить и устранять лишние рендеры в React',
			tags: 'react,оптимизация,performance',
			userId: 1,
			content: `## Сначала измеряйте

Повторный рендер сам по себе не проблема. React быстро обновляет небольшие компоненты, а преждевременная мемоизация добавляет код, который не всегда даёт выигрыш. Сначала воспроизведите замедление и найдите место, которое действительно занимает время.

Откройте React DevTools Profiler, запишите действие пользователя и посмотрите, какие компоненты рендерились и сколько занял commit. Затем проверьте панель Performance в браузере: там видны длинные задачи, дорогие вычисления, layout и paint. Фиксируйте условия замера — размер списка, устройство и браузер — чтобы потом корректно сравнивать результаты.

## Стабилизируйте props, а не только компоненты

\`memo\` полезен, когда дочерний компонент дорогой и получает те же props. Но мемоизация не поможет, если каждый рендер создаёт новые объекты, массивы или функции.

\`\`\`tsx
import { memo } from 'react';

type ResultRowProps = {
  item: { id: string; name: string };
  onSelect: (id: string) => void;
};

const ResultRow = memo(function ResultRow({ item, onSelect }: ResultRowProps) {
  return <button onClick={() => onSelect(item.id)}>{item.name}</button>;
});
\`\`\`

\`useCallback\` сохраняет ссылку на функцию, а \`useMemo\` — результат вычисления. Добавляйте их только там, где это подтверждено профилировщиком. В массив зависимостей включайте все значения, которые читает вычисление: зависимость только от \`row.id\` небезопасна, если функция использует другие поля строки.

## Проверьте границы состояния

Обновление контекста уведомляет всех его потребителей. Если на странице есть независимые блоки, которые меняются с разной частотой, разделите контекст по смыслу. Для внешнего состояния используйте подходящий store или \`useSyncExternalStore\` с стабильным snapshot и корректной подпиской.

Небольшое локальное состояние часто лучше оставлять внутри компонента: общий store нужен только тогда, нескольким частям приложения действительно нужно синхронизировать данные.

## Работайте с размером списка

Когда элементов сотни или тысячи, виртуализация уменьшает число смонтированных строк. Но она требует аккуратной работы с высотой элементов, фокусом и доступностью. Для коротких списков простая виртуализация обычно лишняя.

## Замеряйте снова

После каждого изменения повторите тот же сценарий в Profiler и сравните время commit и отзывчивость интерфейса. Не обещайте фиксированный прирост заранее: результат зависит от данных, устройства и конкретного узкого места. Рабочий цикл простой: измерить → найти причину → внести одно изменение → измерить снова.`,
		},
		{
			title: 'How to find and remove unnecessary React renders',
			tags: 'react,optimization,performance',
			content: `## Start with measurements

A re-render is not a problem by itself. React updates small components quickly, and premature memoization adds code that may not pay off. Reproduce the slowdown first and find the work that actually takes time.

Open React DevTools Profiler, record a user interaction, and inspect which components rendered and how long the commit took. Then check the browser Performance panel for long tasks, expensive calculations, layout, and paint. Record the conditions—list size, device, and browser—so later comparisons are meaningful.

## Stabilize props, not only components

\`memo\` helps when a child component is expensive and receives the same props. It does not help if every parent render creates new objects, arrays, or functions.

\`\`\`tsx
import { memo } from 'react';

type ResultRowProps = {
  item: { id: string; name: string };
  onSelect: (id: string) => void;
};

const ResultRow = memo(function ResultRow({ item, onSelect }: ResultRowProps) {
  return <button onClick={() => onSelect(item.id)}>{item.name}</button>;
});
\`\`\`

\`useCallback\` preserves a function reference, and \`useMemo\` preserves a computed value. Add them only when profiling confirms the benefit. Include every value a calculation reads in its dependency list: depending only on \`row.id\` is unsafe if the function also reads other row fields.

## Review state boundaries

Updating a context notifies all of its consumers. If independent parts of a page change at different rates, split the context by responsibility. For external state, use a store or \`useSyncExternalStore\` with a stable snapshot and a correctly managed subscription.

Keep small local state inside the component where possible. A shared store is useful only when several parts of the app truly need to coordinate the same data.

## Consider list size

For hundreds or thousands of items, virtualization reduces the number of mounted rows. It also adds requirements around item heights, focus, and accessibility, so it is often unnecessary for short lists.

## Measure again

After each change, repeat the same scenario in Profiler and compare commit time and responsiveness. Avoid promising a fixed improvement in advance: results depend on data, device, and the actual bottleneck. The practical loop is measure → identify the cause → make one change → measure again.`,
		},
	),
	createBlog(
		{
			title: 'WebSocket в React: подключение, переподключение и очистка',
			tags: 'websocket,react,реальное время',
			userId: 1,
			content: `## Отделяйте соединение от состояния интерфейса

WebSocket — долгоживущее соединение. Если создавать его прямо при рендере, повторные рендеры могут открыть несколько сокетов. Обычно соединение создают в эффекте или в отдельном сервисе, а при размонтировании закрывают или снимают подписку.

Ниже пример хука, который владеет соединением и корректно очищает его:

\`\`\`tsx
import { useEffect, useState } from 'react';

type Status = 'connecting' | 'open' | 'closed';

export function useMessages(url: string) {
  const [messages, setMessages] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('connecting');

  useEffect(() => {
    let disposed = false;
    const socket = new WebSocket(url);

    socket.onopen = () => {
      if (!disposed) setStatus('open');
    };
    socket.onmessage = event => {
      if (!disposed) {
        setMessages(current => [...current, String(event.data)]);
      }
    };
    socket.onclose = () => {
      if (!disposed) setStatus('closed');
    };

    return () => {
      disposed = true;
      socket.close();
    };
  }, [url]);

  return { messages, status };
}
\`\`\`

Если сокет используется несколькими экранами, его жизненным циклом должен управлять общий сервис, а компоненты лишь подписываются на сообщения и отписываются при размонтировании.

## Переподключение согласуйте с сервером

После неожиданного закрытия клиент может повторять попытку с экспоненциальной задержкой и случайным разбросом (exponential backoff with jitter). Ограничьте частоту попыток и сбрасывайте счётчик после успешного подключения. Перед повторной отправкой команд решите, допускает ли сервер повторы: для важных операций используйте идентификаторы сообщений и идемпотентную обработку.

Браузерный WebSocket API не даёт JavaScript-коду управлять служебными ping/pong-кадрами. Если нужен heartbeat, определите отдельные сообщения протокола и поддержите их на сервере.

## Безопасность и фоновые вкладки

Не передавайте долгоживущие секреты в query-параметрах URL без оценки рисков: URL попадают в логи. Используйте согласованный с сервером механизм аутентификации и проверяйте origin. Браузер или мобильная сеть может приостановить неактивную вкладку и разорвать соединение, поэтому клиент должен восстанавливать состояние после возвращения пользователя.

Проверьте сценарии потери сети, повторного подключения, размонтирования компонента и дублирования сообщений. Надёжность зависит от протокола, очистки подписок и понятного поведения при недоступности сервера — а не только от клиентского хука.`,
		},
		{
			title: 'WebSockets in React: connections, reconnection, and cleanup',
			tags: 'websocket,react,realtime',
			content: `## Separate the connection from UI state

A WebSocket is a long-lived connection. Creating it during render can open multiple sockets as the component renders again. Usually a component creates the connection in an effect and closes it on unmount, or a shared service owns the connection while components subscribe to its events.

Here is a hook that owns the connection and cleans it up correctly:

\`\`\`tsx
import { useEffect, useState } from 'react';

type Status = 'connecting' | 'open' | 'closed';

export function useMessages(url: string) {
  const [messages, setMessages] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('connecting');

  useEffect(() => {
    let disposed = false;
    const socket = new WebSocket(url);

    socket.onopen = () => {
      if (!disposed) setStatus('open');
    };
    socket.onmessage = event => {
      if (!disposed) {
        setMessages(current => [...current, String(event.data)]);
      }
    };
    socket.onclose = () => {
      if (!disposed) setStatus('closed');
    };

    return () => {
      disposed = true;
      socket.close();
    };
  }, [url]);

  return { messages, status };
}
\`\`\`

If several screens share a socket, let a service manage its lifetime while components subscribe and unsubscribe from messages.

## Agree on reconnection with the server

After an unexpected close, retry with exponential backoff and random jitter. Limit retry frequency and reset the counter after a successful connection. Before resending commands, decide whether the server can safely accept duplicates: important operations should use message identifiers and idempotent handling.

The browser WebSocket API does not expose protocol-level ping/pong frames to JavaScript. If you need a heartbeat, define application-level messages and implement them on the server too.

## Security and background tabs

Avoid putting long-lived secrets in URL query parameters without assessing the risk of URLs appearing in logs. Use an authentication mechanism agreed with the server and validate the origin. Browsers and mobile networks can pause inactive tabs or drop connections, so the client should restore state when the user returns.

Test network loss, reconnection, unmounting, and duplicate messages. Reliability depends on the protocol, subscription cleanup, and clear behavior while the server is unavailable—not just on a client hook.`,
		},
	),
	createBlog(
		{
			title: 'Zustand или Redux Toolkit: как выбрать управление состоянием',
			tags: 'zustand,redux,состояние',
			userId: 1,
			content: `## Выбирайте под требования проекта

Zustand и Redux Toolkit решают похожую задачу — хранят состояние, доступное нескольким частям приложения, — но предлагают разные соглашения. Zustand даёт компактный API и позволяет наращивать store постепенно. Redux Toolkit задаёт более строгую структуру через slices, actions и reducers и хорошо подходит для явных потоков обновлений.

Простой store в Zustand:

\`\`\`ts
import { create } from 'zustand';

type CounterState = {
  count: number;
  increment: () => void;
};

const useCounter = create<CounterState>(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
}));
\`\`\`

Похожее состояние в Redux Toolkit описывается slice:

\`\`\`ts
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: {
    increment(state) {
      state.count += 1;
    },
  },
});
\`\`\`

Оба варианта поддерживают типы и селекторы. Неверно говорить, что Redux перерисовывает всё приложение при каждом dispatch: React Redux использует селекторы, и компонент обновляется при изменении выбранного результата. В Zustand поведение тоже зависит от селектора и сравнения значений.

## Когда подойдёт каждый вариант

| Ситуация | Zustand | Redux Toolkit |
| --- | --- | --- |
| Небольшое или среднее приложение | Компактный API, минимум шаблона | Больше структуры |
| Команда с общими соглашениями | Гибкие соглашения | Единые actions и reducers |
| Сложные сценарии middleware | Возможны middleware | Развитая экосистема middleware |
| Отладка переходов состояния | Простые store | Инструменты Redux DevTools |

## Отдельно оцените серверные данные

RTK Query — часть экосистемы Redux Toolkit, но Redux не обязателен для каждого вида состояния. Zustand тоже не заменяет кэширование запросов. Для серверных данных рассмотрите специализированный кэш с инвалидацией и понятными состояниями загрузки и ошибки.

Начните с локального состояния там, где оно достаточно, и выносите данные в общий store только когда действительно нужно управлять ими совместно. Сравнивайте реальные требования: размер команды, сложность обновлений, SSR, тестируемость и опыт разработчиков.`,
		},
		{
			title: 'Zustand or Redux Toolkit: choosing a state management approach',
			tags: 'zustand,redux,state management',
			content: `## Choose based on project requirements

Zustand and Redux Toolkit both manage state shared across an application, but they encourage different conventions. Zustand offers a compact API and lets you grow a store gradually. Redux Toolkit provides a more structured approach with slices, actions, and reducers, which makes state transitions explicit.

A small Zustand store:

\`\`\`ts
import { create } from 'zustand';

type CounterState = {
  count: number;
  increment: () => void;
};

const useCounter = create<CounterState>(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
}));
\`\`\`

Similar state in Redux Toolkit is described with a slice:

\`\`\`ts
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: {
    increment(state) {
      state.count += 1;
    },
  },
});
\`\`\`

Both support typed state and selectors. It is inaccurate to say Redux rerenders the whole app on every dispatch: React Redux uses selectors, and a component updates when its selected result changes. Zustand behavior also depends on the selector and equality comparison.

## When each option fits

| Situation | Zustand | Redux Toolkit |
| --- | --- | --- |
| Small or medium app | Compact API, little boilerplate | More structure |
| Team with shared conventions | Flexible conventions | Explicit actions and reducers |
| Complex middleware scenarios | Middleware is available | Broad middleware ecosystem |
| Debugging state transitions | Simple stores | Redux DevTools |

## Evaluate server data separately

RTK Query is part of the Redux Toolkit ecosystem, but Redux is not required for every kind of state. Zustand does not replace request caching either. For server data, consider a dedicated cache with invalidation and clear loading and error states.

Start with local state when it is enough, and move data into a shared store only when multiple parts of the app need to coordinate it. Compare real needs: team size, update complexity, SSR, testability, and developer familiarity.`,
		},
	),
	createBlog(
		{
			title: 'Типы TypeScript, которые реально экономят время',
			tags: 'typescript,типы,разработка',
			userId: 1,
			content: `## Выводите типы из данных

В приложении почти всегда есть источник истины: ответ API, форма или строка из базы. Опишите его один раз и выводите остальные типы через \`typeof\`, \`keyof\` и утилиты. Так меньше шансов оставить устаревшее дублирование.

## Базовые утилиты

\`\`\`ts
type User = { id: number; name: string; email: string };

type UserPreview = Pick<User, 'id' | 'name'>;
type UserUpdate = Partial<Omit<User, 'id'>>;
type UserId = User['id'];
\`\`\`

\`Pick\` оставляет нужные ключи, \`Omit\` убирает лишние, \`Partial\` делает поля необязательными. Это понятнее, чем вручную повторять структуру.

## Условные типы и infer

Когда результат зависит от аргумента, помогают условные типы:

\`\`\`ts
type IdOf<T> = T extends { id: infer Id } ? Id : never;

type Result = IdOf<{ id: number; name: string }>; // number
\`\`\`

\`infer\` извлекает часть типа без лишнего дженерика. Для объединений полезен \`Extract\`, а когда нужно убрать \`null\` и \`undefined\` — \`NonNullable\`.

## Практический вывод

Сначала опишите источник данных, затем выведите производные типы. Изменение модели автоматически проявится во всех местах использования, и компилятор укажет на несоответствия раньше, чем ошибка попадёт в продакшн.`,
		},
		{
			title: 'TypeScript utility types that actually save time',
			tags: 'typescript,types,dx',
			content: `## Derive types from real data

Most applications have a single source of truth: an API response, a form shape, or a database row. Describe it once and derive the rest with \`typeof\`, \`keyof\`, and utility types. This reduces stale duplicates.

## Core utilities

\`\`\`ts
type User = { id: number; name: string; email: string };

type UserPreview = Pick<User, 'id' | 'name'>;
type UserUpdate = Partial<Omit<User, 'id'>>;
type UserId = User['id'];
\`\`\`

\`Pick\` keeps selected keys, \`Omit\` removes them, and \`Partial\` makes fields optional. This is clearer than rewriting the shape by hand.

## Conditional types and infer

When a return type depends on an argument, conditional types help:

\`\`\`ts
type IdOf<T> = T extends { id: infer Id } ? Id : never;

type Result = IdOf<{ id: number; name: string }>; // number
\`\`\`

\`infer\` extracts part of a type without another generic parameter. \`Extract\` is useful for unions, and \`NonNullable\` removes \`null\` and \`undefined\`.

## Practical takeaway

Describe the source of data first, then derive the rest. Changes in the model surface at every usage site, so the compiler catches mismatches before they reach production.`,
		},
	),
	createBlog(
		{
			title: 'App Router в Next.js: серверные компоненты и кэш',
			tags: 'nextjs,app router,кэш',
			userId: 1,
			content: `## Статика — это не только SEO

Статическая генерация даёт быстрый первый ответ и простое кэширование. Но данные меняются, поэтому важно понимать, какие страницы действительно генерируются статически, а какие должны быть динамическими.

## App Router и серверные компоненты

В App Router страницы по умолчанию серверные. Это удобно для запросов к базе и доступа к переменным окружения: код не попадает в клиентский бандл.

\`\`\`tsx
// app/posts/page.tsx — server component
export default async function Page() {
  const posts = await getPosts();
  return <PostList posts={posts} />;
}
\`\`\`

Интерактивность добавляется отдельными клиентскими компонентами с \`'use client'\`. Не помечайте всю страницу как клиентскую только из-за одной кнопки.

## Кэш и ревалидация

Если данные меняются редко, подойдёт \`revalidate\`. Для персонализированных данных используйте динамический рендер или запрос на клиенте. Не смешивайте подходы без причины: разный срок жизни кэша легко приводит к несогласованности интерфейса.

## Чек-лист перед релизом

- Понять, где живут данные: на сервере или в браузере
- Проверить, что серверный код не попал в клиентский бандл
- Настроить revalidate под реальную частоту изменений
- Проверить состояния загрузки, ошибки и пустого списка

Так производительность становится следствием архитектуры, а не случайной оптимизацией.`,
		},
		{
			title: 'Next.js App Router: server components and caching',
			tags: 'nextjs,app router,caching',
			content: `## Static is not only about SEO

Static generation gives a fast first response and simpler caching. But data changes, so it matters to know which pages are genuinely static and which should be dynamic.

## App Router and server components

In the App Router, pages are server components by default. That is useful for database queries and environment variables: the code does not end up in the client bundle.

\`\`\`tsx
// app/posts/page.tsx — server component
export default async function Page() {
  const posts = await getPosts();
  return <PostList posts={posts} />;
}
\`\`\`

Interactivity is added with separate client components marked \`'use client'\`. Do not turn the whole page into a client component because of one button.

## Cache and revalidation

Use \`revalidate\` for rarely changing data. For personalized data, use dynamic rendering or client requests. Avoid mixing the approaches without a reason: different cache lifetimes easily produce an inconsistent UI.

## Pre-release checklist

- Know where the data lives: server or browser
- Verify server-only code is not bundled to the client
- Set revalidation based on real update frequency
- Check loading, error, and empty states

Performance then follows from architecture rather than from accidental optimizations.`,
		},
	),
	createBlog(
		{
			title: 'Tailwind и именованные классы: как не потерять контроль над стилями',
			tags: 'tailwind,css,стили',
			userId: 1,
			content: `## Зачем нужны глобальные стили

Tailwind хорошо работает для локальных утилит, но повторяющиеся комбинации классов лучше выносить в именованные классы. Это упрощает поддержку и делает разметку читаемее.

## Слои и @apply

\`\`\`css
@layer components {
  .site-container {
    @apply mx-auto w-full max-w-6xl px-4 sm:px-6;
  }

  .site-eyebrow {
    @apply font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground;
  }
}
\`\`\`

Именованный класс остаётся в HTML коротким, а детали стиля собраны в одном месте. Изменения затрагивают все использования класса сразу.

## Токены через CSS-переменные

Цвета и отступы, которые используются в разных компонентах, удобно хранить в переменных. Тогда смена темы не требует правки каждого класса.

\`\`\`css
:root {
  --site-accent: oklch(0.7 0.15 250);
  --site-border: oklch(0.9 0.01 250);
}
\`\`\`

## Когда лучше обычный CSS

Для сложных анимаций, псевдоэлементов и тонкой типографики обычный CSS часто понятнее длинной цепочки утилит. Комбинируйте подходы: Tailwind для раскладки, именованные классы для повторяющихся паттернов, CSS-переменные для токенов темы.`,
		},
		{
			title: 'Tailwind and named classes: keeping styles maintainable',
			tags: 'tailwind,css,maintainability',
			content: `## Why global styles are still useful

Tailwind works well for local utilities, but repeated class combinations are easier to maintain as named classes. They make markup shorter and intent clearer.

## Layers and @apply

\`\`\`css
@layer components {
  .site-container {
    @apply mx-auto w-full max-w-6xl px-4 sm:px-6;
  }

  .site-eyebrow {
    @apply font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground;
  }
}
\`\`\`

The named class stays short in HTML while all style details live in one place. A change applies to every usage at once.

## Tokens with CSS variables

Colors and spacing shared across components are easier to store in variables. A theme change then does not require editing every class.

\`\`\`css
:root {
  --site-accent: oklch(0.7 0.15 250);
  --site-border: oklch(0.9 0.01 250);
}
\`\`\`

## When plain CSS is better

For complex animations, pseudo-elements, and typography details, plain CSS is often clearer than a long utility chain. Combine the approaches: Tailwind for layout, named classes for repeated patterns, and CSS variables for theme tokens.`,
		},
	),
];
