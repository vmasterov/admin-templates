# HANDOFF — admin-templates

Контекст учебного проекта для передачи между диалогами. Обновлён: 31.12.2026.

## Цель

Отточить навыки проектирования:
- **компонентов** — что вынести в чистые функции, что в хук (React) / composable (Vue), что оставить
  в компоненте;
- **приложения целиком** — структура, слои, связи между частями.

Итог: шаблон админ-панели в git (React и Vue) — стартовая точка для любого проекта, плюс проект для
интервью, где можно объяснить каждое архитектурное решение.

Ритм: занятия примерно через день, поэтому план считается в **сессиях**, а не в неделях.

## Документация проекта

- `HANDOFF.md` — общий статус проекта, сроки, принятые сквозные решения и следующий шаг.
- `PLAN-UPDATE-2026-10-25.md` — корректировка курса под вертикальный срез до R1 (февраль 2027).
- `docs/spec.md` — ТЗ админки блога.
- `docs/<тема>.md` (сейчас `docs/routing.md`, `docs/data-table.md`) — детальный дизайн (RADIO), прогресс и решения по
  конкретному модулю (детали модуля хранятся там, в `HANDOFF.md` не дублируются).

## ⚠ Текущий этап, график до R1 и срок (обновлено 31.12.2026)

**Роутинг ОБЯЗАТЕЛЬНО закончить до 8 декабря 2026** (сдвиг на 1 неделю из-за потери недели при
перенастройке инструментов; если не будет форс-мажоров) — **выполнено в срок (08.12.2026)**.
С декабря — вертикальный срез `/articles` (PLAN-UPDATE-2026-10-25, шаг 2) и график Фазы 1 до **рубежа R1 (начало марта 2027, со сдвигом на 4 дня из-за переноса новогодней паузы на 1–7 января 2027)** по `02-phase-1-dec-feb-2027-v2.md`.

ТЗ готово: `docs/spec.md`. Дизайн роутинга: `docs/routing.md`. Дизайн таблицы: `docs/data-table.md`.

### Актуальный бюджет и пошаговый график Фазы 1 (56 будних утренних сессий до R1):
- **W01–W02 (7–18 дек) — Выполнено (`10 / 10` сессий):** закрыт роутинг React (08.12), завершён цикл RADIO и чистое ядро `shared/lib/table` (15.12), созданы статичные моки, `fetchConfig` и выборка `fetchData` (18.12).
- **W03 (21–25 дек) — Выполнено (`5 / 5` сессий):**
  - *Пн 21.12 (`1 / 5`):* поиск по подстроке `title`, изменяемое in-memory состояние моков и `deleteArticle.ts`.
  - *Вт 22.12 (`2 / 5`):* каркас React-адаптера `useDataTable` (`shared/lib/table/hooks/useDataTable.ts`) и `Promise.all` с флагом `ignore`.
  - *Ср 23.12 (`3 / 5`):* завершён `useDataTable` (защита от гонок через `AbortController`, поддержка `signal` в `fetchData.ts`, сброс `page = PAGE`, `try / catch` в `deleteRow`, `IDataTableProps<TData>`).
  - *Чт 24.12 (`4 / 5`):* `filterOptions` из `mockDictionaries.ts` в `IColumnConfig` и `mockArticlesConfig.ts`, выбор CSS Modules (`*.module.css`), перенос UI-компонентов в `react/src/shared/ui/DataTable/components/` (`DataTable/DataTable.tsx`, `DataTable/DataTable.module.css`, `Filters/Filters.tsx`, `index.ts`), `TData extends { id: number | string }`, иконки сортировки (`↑` / `↓` / `↕`) и безопасный рендер ячеек.
  - *Пт 25.12 (`5 / 5`):* очищены типы чистого ядра `shared/lib/table/types/table.type.ts` от импортов React (`IDataTableProps` вынесен в `shared/ui/DataTable/types/`), завершён управляемый компонент `Filters.tsx` + `Filters.module.css` (чекбоксы, подсветка активного фильтра, закрытие по `pointerdown` при `isOpen`), добавлены `showRowNumber`, `renderActions`, условные контролы сортировки/фильтров и визуальный статус `loading` (`opacity: 0.5` без блокировки контролов) в `DataTable.tsx`, заложен каркас `RenderActions.tsx` и подключён `<DataTable />` на странице `Articles.tsx`.
- **W04 (28–31 дек 2026) — Выполнено (`4 / 4` рабочих сессии; `19 / 56` сессий Фазы 1 — 33.9%):**
  - *Пн 28.12 – Вт 29.12 (`2 / 4`):* выделен универсальный компонент `react/src/shared/ui/Dropdown/Dropdown.tsx` + `Dropdown.module.css` (позиционирование относительно правой границы экрана через `useLayoutEffect` + `getBoundingClientRect()`, сброс `isRightMode` при закрытии, закрытие по клику вне `pointerdown` и опциональное закрытие по клику на контент `closeOnContentClick`), на `Dropdown` переведены `Filters.tsx` и `RenderActions.tsx` (`RenderActions.module.css`), вынесен отдельный компонент сортировки `Sort.tsx` + `Sort.module.css`, подключены глобальные стили `react/src/index.css` с CSS-переменной `--color-active`.
  - *Ср 30.12 – Чт 31.12 (`2 / 4`):*
    - реализован управляемый компонент пагинации `react/src/shared/ui/DataTable/components/Pagination/Pagination.tsx` + `Pagination.module.css` (кнопки «Назад» / «Вперёд», прямой ввод номера страницы через черновик `draft ?? pagination.page` со сбросом в `onBlur` и ограничением `maxPageNumber`, выбор лимита `5 / 10 / 30 / Все`) и подключён в `DataTable.tsx`;
    - `RenderActions.tsx` перенесён в фичу `react/src/features/articles/components/RenderActions/`, подключена навигация на страницу редактирования через `buildPath('articleEdit', { id })` и удаление строки через `deleteRow`;
    - создан каркас компонента поиска `react/src/features/articles/components/Toolbar/Toolbar.tsx` + `Toolbar.module.css` и передан в слот `toolbar` на странице `Articles.tsx` (принято решение не имитировать AI-поиск в моках, а подключить реальный эндпоинт на этапе W10).
- **Новогодний отдых (1–7 янв 2027, пт–чт):** пауза в коде и контенте (только короткие повторы алгоритмов по 20 мин + ежедневный Anki).
- **W05–W08 (8 янв – 3 фев, 18 оставшихся сессий блока бэкенда; всего 20 сессий с учётом 4 сессий W04):**
  - *Первая половина (8 сессий: Пт 8 янв, 11–15 янв, 18–19 янв):* теория HTTP/REST, архитектура Node.js, поднятие Fastify/Express + TS; теория реляционных БД, подключение облачного PostgreSQL (Neon/Supabase); схема 4 таблиц (`categories`, `tags`, `articles`, `article_tags`), миграции, сиды; `GET /api/data-table/config/articles` и `DELETE /api/articles/:id`.
  - *Вторая половина (10 сессий: 20 янв – 2 фев):* теория SQL (`JOIN`, `EXISTS`, `ILIKE`, `LIMIT/OFFSET`, индексы); параметризованный запрос `GET /api/data-table/data/articles` (фильтры, мультисортировка по белому списку, пагинация + `COUNT`); настройка CORS, переключение фронтенда с моков на реальный API и сквозная отладка (попутно добить мелкие штрихи `DataTable`: `getRowNumber` и заглушку `empty`).
- **W09 (3–9 фев, 5 сессий):** деплой каркаса фронта и бэка (VPS/PaaS, Docker, env, GitHub Actions) до AI-фичи.
- **W10 (10–23 фев, 10 сессий):** AI-фича (`POST /api/articles/ai-filter` — естественный язык → валидированные через Zod фильтры) и подключение поля AI-поиска в `Toolbar` таблицы.
- **W11 (24 фев – 3 мар, 6 сессий):** оформление `README.md`, обновление резюме, 5–8 калибровочных откликов + 2 буферные сессии на непредвиденные баги.

### Осознанные сокращения в Фазе 1 (для учёта на пост-R1 этапе):
1. **Перенос публикаций на Хабр (экономия 9 сессий):** Пост 1 (декабрь) и февральские статьи перенесены на весну/лето 2027 ради сохранения утренних слотов кода.
2. **Облачный PostgreSQL (Neon/Supabase) + чистый `pg` с параметризованными SQL-запросами `$1, $2`:** отказ от локального Docker для БД и ORM/Query Builder (`Knex/Kysely/Drizzle`) ради прозрачного понимания SQL и экономии времени.
3. **Отказ от ветки Vue (`vue/`), редактора статей (`/articles/create`, `/articles/:id/edit`), `/comments` и UI-полировки до R1:** вертикальный срез R1 строится на React; перенос `shared/lib/table` во Vue и остальные страницы уходят на пост-R1 этап.
4. **Отказ от unit-тестов ядра `DataTable` на этапе сборки среза:** перенесены на этап полировки после R1.
5. **Отказ от мок-реализации AI-поиска в `Toolbar`:** `Toolbar` остаётся UI-слотом до подключения реального LLM-эндпоинта в W10.
6. **Протокол Anki для бэкенда, деплоя и AI:** по итогам каждой теоретико-практической сессии (январь–февраль) ключевые вопросы и выводы фиксируются в специальный файл в репозитории Anki для ежедневного 30-минутного повторения.

### Хронология выполненных сессий:
- RADIO: R, A, D, I, O — полностью готовы (для роутинга).
- Проверка цикла (трассировка 2 сценариев + контрольный тест на 8 вопросов) — пройдена 23.11.2026.
- В коде заложены каркасы типов и папок (`react/src/shared/lib/router/types`,
  `react/src/features/auth/types`, `react/src/app/types`, `react/src/app/adapters/router`,
  `react/src/shared/config/router.config.ts`).
- Сессия 25.11.2026: установлен `react-router` (`^8.5.3`), реализованы `createBuildPath` и
  `checkAccess` (поправлен дженерик `TCheckAccess` на уровень сигнатуры функции).
- Сессия 30.11.2026: реализованы `getMenuItems` (с type guard `isPageKey`), `requireAuth` и
  barrel-экспорт `guards/index.ts`.
- Сессия 04.12.2026: дописан `guestOnly`, полностью закрыты чистые функции ядра (`shared/lib/router`);
  обновлён `shared/config/router.config.ts` под все маршруты ТЗ с привязкой `buildPath` и `menuItems`;
  реализована заглушка сессии `features/auth/getSession.ts` с кэшированием и `loginMock` / `logoutMock`;
  создан `app/config/guards.config.ts` (`guestOnly<typeof routes>('articles')`, `requireAuth<typeof routes>('login')`).
- Сессии 07–08.12.2026 (закрытие роутинга React): созданы страницы-заглушки (`pages/`),
  `app/config/pages.config.ts`, `TStaticPageKey` в `shared/lib/router/types`, `sessionContext` и
  middleware (`createAuthMiddleware`, `createGuardMiddleware` в `app/middleware/`), адаптер
  `createRoutes` (`app/adapters/router/`), базовый `Layout` (`app/layout/Layout.tsx`) и сборка
  `createBrowserRouter` + `RouterProvider` в `App.tsx`. Все сценарии проверены в браузере —
  **каркас роутинга React закрыт в срок (08.12.2026)**.
- Сессия 09.12.2026 (старт `DataTable` на мок-API, `docs/data-table.md`):
  - Закрыт **шаг R (Requirements)** по RADIO-мини: зафиксированы базовые колонки `/articles`, серверная модель пагинации, сортировки и фильтрации (на этапе моков имитируются через `fetchData`), состояния `loading / empty / error`, отказ от `a11y`, drag-and-drop, скрытия/ресайза колонок и чекбоксов в базовой версии.
  - Проработан **шаг A (Architecture)**: согласовано разделение на чистое ядро (`shared/lib/table`: переключение сортировки, сброс `page = 1`, математика пагинации), универсальный хук `useDataTable` (инверсия зависимостей через колбэк `fetchData(query)` без знания об эндпоинтах), глупый UI-компонент `DataTable` со слотом под поиск и слой фичи/страницы (`features/articles` + `Articles.tsx`).
- Сессия 10.12.2026 (продолжение RADIO по `DataTable`, `docs/data-table.md`):
  - Закрыт **шаг D (Data Model)**: зафиксированы раздельные запросы `api/data-table/config/:entity` (кэш до перезагрузки) и `api/data-table/data/:entity`, плоские типы `IColumnConfig`, `TSortState = string[]` (формат JSON:API `['status', '-createdAt']`), `TFiltersState`, `IPaginationState` и `ITableResponse<TData>`.
  - Начат **шаг I (Interface)**: зафиксированы сигнатуры чистого ядра (`updateSort`, `updateFilter`, `updatePagination`, `getRowNumber`) и входные аргументы хука `useDataTable` (`fetchConfig`, `fetchData`, `deleteRow`).
- Сессия 11.12.2026 (закрытие RADIO и старт кода `shared/lib/table`, `docs/data-table.md`):
  - Полностью закрыт **шаг I**: зафиксированы возвращаемые поля и методы `useDataTable` (`columns`, `rows`, `status`, `error`, `sort`, `filters`, `pagination`, `handleSort`, `handleFilter`, `setPage`, `setLimit`, `deleteRow`) и пропсы `<DataTable />` со слотом `toolbar` и рендер-пропсами `showRowNumber`, `renderCell`, `renderActions` (без подмешивания UI-заглушек в серверный конфиг колонок в хуке — ADR-004).
  - Закрыт **шаг O** и проведена **трассировка сценария** (сброс `page = 1`, заглушка «Нет данных», вывод ошибки без сброса фильтров, отмена предыдущего запроса и блокировка контролов при `loading`).
  - Написаны и проверены типы чистого ядра `react/src/shared/lib/table/types/table.type.ts` и `index.ts`.
- Сессия 14.12.2026 (чистые функции сортировки в `shared/lib/table`):
  - Реализованы и отрефакторены до эталонного вида `react/src/shared/lib/table/updateSort.ts` (декларативный вариант через `findIndex` / `map` / `filter` с относительным импортом `./types`) и `react/src/shared/lib/table/getColumnSortDirection.ts` (принимает `(column, sortState)` и возвращает `'asc' | 'desc' | undefined` для отрисовки стрелок в UI-шапке).
- Сессия 15.12.2026 (завершение чистого ядра `shared/lib/table`):
  - Упрощён тип `TFiltersState` до `Record<string, string[]>` (всегда массив выбранных значений), добавлены функциональные сигнатуры `TUpdateSort`, `TGetColumnSortDirection`, `TUpdateFilter`, `TUpdatePagination`, `TGetRowNumber` в `react/src/shared/lib/table/types/table.type.ts`.
  - Реализованы оставшиеся чистые функции ядра `updateFilter.ts` (через `??` и деструктуризацию `{ [column]: _, ...rest }` при очистке пустого ключа), `updatePagination.ts` (с защитой `Math.max(1, ...)`), `getRowNumber.ts` и barrel-экспорт `index.ts`. Настроено правило ESLint `@typescript-eslint/no-unused-vars` (`ignoreRestSiblings: true`, `varsIgnorePattern: '^_'`) в `react/eslint.config.js`.
  - Принято решение пропустить unit-тесты ядра на текущем этапе для сокращения лага и сразу перейти к мок-API статей и React-адаптеру `useDataTable`.
- Сессии 16–18.12.2026 (типы статей, статичные моки и базовая выборка в `features/articles/`, закрытие W02 `5 / 5`):
  - Зафиксированы типы `IArticle` и `IArticleDTO` (`react/src/features/articles/types/article.type.ts` и `types/index.ts`).
  - Созданы статичные моки без генерации в цикле (`react/src/features/articles/api/mock/`: `mockDictionaries.ts`, `mockArticles.ts`, `mockArticlesConfig.ts`, `mockArticlesDTO.ts` на 25 записей).
  - Реализованы `randomDelay` (`shared/helpers`), `fetchConfig` (`features/articles/api/fetchConfig.ts`) и базовая выборка `fetchData` (`features/articles/api/fetchData.ts`).
- Сессия 21.12.2026 (завершение мок-API статей, W03 `1 / 5`):
  - В `fetchData.ts` добавлен регистронезависимый поиск по подстроке `title` (от 3 символов с `.trim()`) в комбинации по `AND` с фильтрами по скалярным полям и массивам тегов.
  - В `mockArticlesDTO.ts` добавлено изменяемое in-memory состояние списка с функциями `getMockArticlesDTO`, `deleteMockArticle` и `restoreMockArticles`.
  - Согласован контракт `TDeleteArticle = (articleId: number | string) => Promise<void>` и необязательный `params?: ITableQueryParams` в `TFetchData` (`api.type.ts`), реализован `deleteArticle.ts`.
- Сессия 22.12.2026 (старт React-адаптера `useDataTable`, W03 `2 / 5`):
  - Добавлены интерфейсы `IUseDataTableOptions<TData>` и `IUseDataTableReturn<TData>` в `react/src/shared/lib/table/types/table.type.ts`.
  - Заложен каркас хука `react/src/shared/lib/table/hooks/useDataTable.ts`: состояния (`rows`, `columns`, `sort`, `filters`, `pagination`, `error`, `status`), внутренняя функция `loadData` с `try / catch` и параллельная инициализация при монтировании через `Promise.all([fetchData(), fetchConfig()])` с cleanup-флагом `ignore` (по правилам React 19 `react-hooks/set-state-in-effect`).
- Сессия 23.12.2026 (завершение хука `useDataTable` и старт каркаса `DataTable.tsx`, W03 `3 / 5`):
  - В `useDataTable.ts` реализована защита от гонок запросов через `AbortController` + `useRef` (с проверкой локального `localAbortController.signal.aborted` в `catch`), сброс `page = PAGE` в `handleSort`, `handleFilters`, `setLimit` и обработка `deleteRow` с `try / catch`; добавлена поддержка `signal?: AbortSignal` в `fetchData.ts`.
  - В `table.type.ts` добавлены `TTableStatus` и интерфейс пропсов `IDataTableProps<TData>`; создан базовый каркас `react/src/shared/ui/DataTable/DataTable.tsx` и `index.ts`.
- Сессия 24.12.2026 (опции фильтров в конфиге, CSS Modules и перенос UI-компонентов таблицы, W03 `4 / 5`):
  - В `IColumnConfig` (`table.type.ts`) и `mockArticlesConfig.ts` добавлено поле `filterOptions` из `mockDictionaries.ts` (для `category`, `status`, `tags`; для `title` и `author` `isFilterable: false`).
  - Выбран CSS Modules (`*.module.css`) для быстрой сборки до R1; UI-компоненты таблицы перенесены из `shared/lib/table/components/` в `react/src/shared/ui/DataTable/components/` (`DataTable/DataTable.tsx`, `DataTable/DataTable.module.css`, `Filters/Filters.tsx`, `index.ts`).
  - В `DataTable.tsx` добавлено ограничение дженерика `TData extends { id: number | string }`, отрисовка иконок сортировки (`↑` / `↓` / `↕`), вызов `onSortChange`, интеграция `<Filters />` и безопасный рендер ячеек (`renderCell` + fallback).
- Сессия 25.12.2026 (закрытие W03 `5 / 5` — изоляция типов ядра, управляемые фильтры и интеграция `DataTable` на `/articles`):
  - Из `react/src/shared/lib/table/types/table.type.ts` убраны импорты React (`ReactNode`, `IDataTableProps` вынесены в `react/src/shared/ui/DataTable/types/`), добавлен тип `IColumnConfigFilterOptions`.
  - Реализован управляемый компонент `Filters.tsx` + `Filters.module.css` (чекбоксы опций, подсветка активного фильтра `.filterButtonActive`, toggle открытия и закрытие по `pointerdown` вне поповера при `isOpen`).
  - В `DataTable.tsx` + `DataTable.module.css` добавлены условный рендер сортировки/фильтров по `isSortable` и `isFilterable && filterOptions`, колонки `showRowNumber` и `renderActions`, вывод ошибки и визуальная индикация загрузки (`opacity: 0.5` без блокировки контролов).
  - Заложен каркас `Dropdown.tsx` + `Dropdown.module.css` и подключён `<DataTable />` на странице `react/src/pages/Articles.tsx`.
- Сессии 28–29.12.2026 (универсальный `Dropdown`, декомпозиция `Sort` и глобальные CSS-переменные, `2 / 4` на W04):
  - Сдвинут график новогодней паузы на **1–7 января 2027** (рабочие слоты 28–31 декабря + возврат к работе с 8 января, общий бюджет 56 сессий сохранён без изменений).
  - Реализован универсальный UI-компонент `react/src/shared/ui/Dropdown/Dropdown.tsx` + `Dropdown.module.css`: автоматическое выравнивание по правому краю (`alignRight`) при выходе за правую границу экрана через `useLayoutEffect` + `getBoundingClientRect()` со сбросом `isRightMode` при закрытии, закрытие по клику вне (`pointerdown`) и опциональное закрытие при клике на внутренний контент (`closeOnContentClick`).
  - На `<Dropdown />` переведены `Filters.tsx` и `RenderActions.tsx` + `RenderActions.module.css` (поправлен cleanup `removeEventListener`); управление сортировкой в шапке таблицы вынесено в отдельный компонент `react/src/shared/ui/DataTable/components/Sort/Sort.tsx` + `Sort.module.css`.
  - В `react/src/index.css` задан базовый шрифт `Arial, sans-serif` и глобальная CSS-переменная `--color-active: #b40000` для единой подсветки активных контролов (`Sort`, `Dropdown`).
- Сессии 30–31.12.2026 (закрытие W04 `4 / 4` — пагинация, `RenderActions` с роутером/удалением и слот `Toolbar` на `/articles`):
  - Реализован компонент пагинации `react/src/shared/ui/DataTable/components/Pagination/Pagination.tsx` + `Pagination.module.css` (кнопки «Назад» / «Вперёд», прямой ввод номера страницы через черновик `draft ?? pagination.page` со сбросом в `onBlur` и ограничением `maxPageNumber`, селект лимита `5 / 10 / 30 / Все`) и подключён под таблицей в `DataTable.tsx`.
  - Компонент `RenderActions.tsx` перенесён в фичу `react/src/features/articles/components/RenderActions/`, подключена навигация на страницу редактирования статьи (`buildPath('articleEdit', { id })` → `navigate`) и удаление строки через `deleteRow(row.id)`.
  - Создан компонент-слот `react/src/features/articles/components/Toolbar/Toolbar.tsx` + `Toolbar.module.css` и передан в `toolbar={<Toolbar />}` на странице `react/src/pages/Articles.tsx` (принято решение не писать мок-логику для AI-поиска, а подключить реальный LLM-эндпоинт на этапе W10).
- Мелкие улучшения на будущее по роутингу (не блокируют срез): вынести `createBrowserRouter` и
  `getMenuItems(routes)` на уровень модуля, заменить `<div onClick>` выхода в `Layout` на `<button>`.

Порядок среза (согласован 12.11, уточнён 18.12, календарно сдвинут на 4 дня 29.12): RADIO среза и контракт API (1–2) → DataTable на мок-API (завершено 31.12.2026) → бэкенд Node.js + PostgreSQL (январь 2027, с 08.01) → деплой каркаса (начало февраля) → AI-фильтры (середина февраля) → финализация R1 (начало марта 2027).

**Риск по бэкенду (учтён в `02-phase-1-dec-feb-2027-v2.md`):** оценка увеличена вдвое (`×2`, 20 сессий) с переходом на облачный PostgreSQL (Neon/Supabase) и чистый `pg` без ORM.

Историческое (до ТЗ, устарело):

Черновик требований к роутингу (вход для ТЗ, ещё не согласован):
- публичные страницы: логин, 404;
- защищённые: дашборд, список и карточка сущности (`/users`, `/users/:id`);
- доступ по ролям (например, admin / viewer);
- редирект неавторизованного на логин с возвратом на исходную страницу после входа.

## Исходный план пользователя (первое сообщение)

```markdown
Планы по написанию отдельных компонентов (на React и Vue)
Итог: шаблон админ-панели в git — стартовая точка для любого проекта
Этап 1 — Детали проекта: установка, роутинг, HTTP-клиент, авторизация, лейаут (хедер, футер, сайдбар)
Этап 2 — Компоненты:
Tier 1: DataTable (сортировка, пагинация, фильтры), Form (валидация, состояния, submit),
Modal/Dialog, Select/Dropdown (поиск, мульти-выбор), Toast/Notification
Tier 2: Infinite Scroll / Virtual List, Tabs, DatePicker
Этап 3 — Архитектура минимум: SOLID на практике (пример на TS, как выглядит нарушение),
RADIO Framework (спроектировать будущий проект, как на интервью — вслух)
Этап 4 — Продакшн проект: структура + базовый функционал, основные фичи,
полировка/тесты/edge cases, деплой + документация
Итог: проект, который можно показать на интервью и объяснить каждое архитектурное решение
```

## Согласованный план (переработанный)

**Ключевые изменения относительно исходного:**
- SOLID и RADIO не отдельным этапом, а **применяются к каждой теме** с самого начала.
- Логика выносится в **чистый TS-слой** (`src/shared/lib`), хук/composable — тонкий адаптер.
- Вместо «повторять 5 дней» — итерации с усложнением (новое требование в последней сессии).

**Цикл одной темы (5 сессий):**
1. Дизайн по RADIO-мини: требования, API (props/events/slots), состояние, раскладка
   «core / хук / компонент».
2. Core + тесты (в React-проекте).
3. React-адаптер и компонент.
4. Перенос core во Vue **без правок** + Vue-адаптер и компонент.
5. Новое требование: с нуля по памяти, фреймворки чередуем; разбор, что сломалось и какой принцип
   SOLID нарушен.

Каждое решение записывается в `docs/` (короткий ADR: решение → почему → цена).

**Этапы:**
- **Этап 0 — Установка (~3 сессии)** — ✅ завершён.
- **Этап 1 — Каркас (~14 сессий):** роутинг → HTTP-клиент → авторизация → лейаут. Сокращённый цикл:
  дизайн + core → React → Vue. В core роутинга: описание маршрутов с метаданными (title, auth, роли,
  лейаут), guards как чистые предикаты, сборка URL с параметрами, позже меню и хлебные крошки.
- **Этап 2 — Компоненты (8 × 5 = 40 сессий):** Modal → Toast → Form → Select → DataTable → Tabs →
  Virtual List → DatePicker. a11y (клавиатура, ARIA) — в требованиях каждого компонента.
  Новые требования для сессии 5: Modal — стек модалок, фокус-трап; Toast — очередь с лимитом, ошибки
  HTTP → тост; Form — async-валидация, динамические поля; Select — асинхронные опции; DataTable —
  переход с клиентской пагинации на серверную; Tabs — синхронизация с URL; Virtual List — строки
  динамической высоты; DatePicker — диапазон, локаль.
- **Этап 3 — Продакшн-проект (~12 сессий):** RADIO всего приложения вслух (Claude — интервьюер) →
  фичи (например, мини-CRM) → E2E (Playwright) и edge cases → деплой, README, сводка решений.

Итого ~70 сессий, ~5 месяцев. **Открытый вопрос:** финальный проект на обоих фреймворках или на одном —
пересмотреть перед Этапом 3 по затраченному времени.

**RADIO** — фреймворк фронтенд-системного дизайна (GreatFrontEnd). Порядок шагов важен: каждый
следующий опирается на результат предыдущего. Применяется и к компоненту, и ко всему приложению.

| Шаг | Что это | Какие вопросы задаём | Результат |
|---|---|---|---|
| **R — Requirements** | Требования и рамки задачи | Какие сценарии? Что входит, что вне рамок? Нефункциональные: устройства, объём данных, a11y, i18n? | Список требований + «вне рамок» |
| **A — Architecture** | Из каких частей состоит решение и кто за что отвечает | Какие модули/слои? Как связаны? Компонент: что в core, что в хуке/composable, что в компоненте. Приложение: роутинг, API-клиент, состояние, UI | Схема частей и связей |
| **D — Data model** | Какие данные есть и где живут | Серверные данные или клиентское состояние? Что хранить, а что вычислять (пример: `getArticleStatus`)? Форма состояния, нормализация | Типы и структура состояния |
| **I — Interface** | Контракты между частями | Компонент: props / events / slots. Core: сигнатуры функций. Сервер: эндпоинты, запрос/ответ | Сигнатуры и контракты |
| **O — Optimizations** | Качество сверх «работает» | Производительность (виртуализация, мемоизация, debounce, кэш), a11y (клавиатура, ARIA, фокус), UX (загрузка / ошибка / пусто), edge cases, безопасность | Список улучшений с приоритетами |

Ориентир по времени на интервью (GreatFrontEnd): R ~15%, A ~20%, D ~10%, I ~15%, O ~40% — основная
оценка идёт на шаге O, поэтому первые шаги проходят быстро и по делу.

**Договорённость:** пользователь раньше RADIO не знал — на каждой сессии дизайна явно помечать шаг
(R/A/D/I/O), объяснять, зачем он и какие вопросы задаются, в конце показывать, как результат шага
повлиял на код.

**Проверка в конце цикла RADIO** (после шага O, до кода):
1. **Трассировка** — пользователь письменно ведёт 1–2 сценария через все модули: кто
   вызывается, что получает, что возвращает.
2. **Тест** на 8–10 вопросов по решениям всех шагов (почему так, а не иначе).

Найденные пробелы закрываются до начала кода. Причина: на шаге I первого цикла
(роутинг) было ощущение «понимаю части, но не целое».

## Что сделано (Этап 0)

Репозиторий: `github.com/vmasterov/admin-templates`, локально
`/Users/vm7/Владимир Мастеров/01 - Обучение/00 - projects/admin-templates`. Ветка `main`, всё смёрджено
(PR #1 хуки, #2 React, #3 Vue).

- Корень: `docs/` (`spec.md`, `routing.md`), `react/`, `vue/`, `scripts/git-hooks/{branch-name,commit-msg}`,
  `lefthook.yml`, корневой `README.md` (решения по репозиторию).
- **react/**: Vite 8 + React 19 + TS 6 (strict), ESLint 10 + Prettier, Vitest, Docker (node:22-alpine →
  nginx), runtime env (`window.__env__`), алиас `@/`. `react/README.md` — полная пошаговая
  инструкция (перенос `vite-react-setup` с пометками «Раньше: …»).
- **vue/**: create-vue + Vue 3.5 + TS 6, `vue-tsc`, ESLint (`eslint-plugin-vue`,
  `@vue/eslint-config-typescript`), Prettier, Vitest, тот же Docker/env. `vue/README.md` — копия React-
  инструкция с пометками «Отличие от React».
- В `src/` обоих проектов пока только `App`, `main`, `global.d.ts`, `shared/config/env.ts` (в `react/src`
  также заложены папки и файлы типов для роутинга).

## Принятые решения и причины

- **Один репо, три независимые папки** (без workspaces): два самостоятельных проекта + общий `docs/`.
  `shared/lib` переносится копированием — это и проверка, что ядро не зависит от фреймворка.
- **Структура `src/`:** `app/ pages/ features/ shared/{lib,ui,api,config}`; импорты только сверху вниз
  `app → pages → features → shared`. FSD отвергнут как избыточный.
- **lefthook** (brew) вместо husky + lint-staged: корень без npm; проверки только изменённого проекта
  и файлов. Цена: `lefthook install` после каждого клона.
- **Хуки вызывают скрипты проектов** (контракт `format`, `lint`, `test:related`, `build`), блок
  проверок один на оба проекта через YAML-якорь `&checks`.
- `pre-commit` (`piped`): `branch-name` → проекты параллельно, внутри по очереди
  `format (stage_fixed) → lint → test:related → build`. `commit-msg`: Conventional Commits, проверка
  только первой строки (`head -n1`; иначе проходили merge-коммиты).
- Скрипты `lint: "eslint"`, `format: "prettier --write"` — **без `.`**, чтобы хук передавал файлы.
- **Сборка на pre-commit** (коммит и пуш идут вместе); `dist` не удаляем.
- **Без `--fix` в хуке**, автоисправление — в WebStorm при сохранении.
- **`max-lines: 180` — рекомендация, не правило ESLint** (не делить файлы искусственно).
- TS: `strict` явно; `paths` без `baseUrl` (устарел в TS 6).
- Docker: `node:22-alpine` (Node 20 EOL), без `max_old_space_size`.
- Порты: React 3000, Vue 3000 (пользователь оставил), API 3001.
- Git: ветки `<type>/<desc>`, в `main` только через PR; `push.autoSetupRemote` вклюён;
  после упавшего хука — обычный `git commit`, не `--amend`.
- Скрипты хуков — в отдельных файлах (цвета оставлены), не inline в YAML.

## Открытые вопросы / на потом

- **ТЗ проекта** — закрыто (`docs/spec.md`, скорректировано `PLAN-UPDATE-2026-10-25.md`).
- Финальный проект: оба фреймворка или один — решить перед Этапом 3.
- Vue: `noUncheckedIndexedAccess` есть только во Vue — добавить в React или убрать (единообразие);
  дублирующиеся опции в `vue/tsconfig.app.json`; удалить `@vitejs/plugin-vue-jsx`, если JSX не нужен;
  алиас Vue можно перевести на `tsconfigPaths: true`; порт Vue (сейчас совпадает с React).
- Для тестов компонентов: Vue — `jsdom` + `@vue/test-utils`, React — `jsdom` +
  `@testing-library/react` (поставить при первом компоненте).
- `commit-msg`: при появлении локальных merge/revert добавить пропуск
  `^(Merge |Revert "|fixup! |squash! |amend! )`.
- WebStorm показывает предупреждение о типах на `prettierConfig` в `vue/eslint.config.js` —
  безвредно, ждать обновления `@vue/eslint-config-typescript`.
- `docs/` — вести ADR с роутинга (`docs/routing.md` уже ведётся).

## Предпочтения пользователя

- Русский язык; ответы кратко (3–5 предложений), длинное — предупредить и спросить.
- SOLID и модульная архитектура; файлы кода ≤ 180 строк (для документации ограничение не действует).
- Пользователь правит код сам и просит проверить.
- README — подробные пошаговые инструкции с примерами кода и объяснениями «как и почему».
