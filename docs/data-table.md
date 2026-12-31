# DataTable — дизайн и план реализации

Модуль универсальной таблицы данных (`shared/lib/table` + `shared/ui/DataTable`) и её применение на странице `/articles`. Статус: **цикл RADIO полностью закрыт (11.12.2026); чистое ядро `react/src/shared/lib/table/` полностью реализовано (15.12.2026); мок-API статей `react/src/features/articles/api/` полностью реализован (21.12.2026); React-адаптер `useDataTable` завершён (23.12.2026); закрыта неделя W03 (`5 / 5`): UI-компонент `DataTable`, управляемые фильтры `Filters`, разделение типов и базовое подключение на `/articles` (25.12.2026); выделен универсальный `Dropdown`, декомпозирован `Sort` и подключены глобальные стили (29.12.2026); завершена пагинация `Pagination`, перенесён `RenderActions` в `features/articles` с навигацией и удалением, подключён слот `Toolbar` на `/articles` — фронтенд-срез на моках завершён (31.12.2026)**.

---

## 1. Проектирование по RADIO-мини

### Шаг R — Requirements (Требования и границы)

**Входит в базовую версию (вертикальный срез `/articles` до R1 — начало марта 2027):**
- **Колонки таблицы статей:**
  1. Сквозной порядковый номер строки (не меняется при сортировке, считается от текущей страницы).
  2. ID статьи.
  3. Название статьи.
  4. Категория.
  5. Статус (вычисляется по `publishedAt`).
  6. Теги.
  7. Дата создания (`createdAt`).
  8. Дата редактирования (`updatedAt`).
  9. Меню действий (`morevert`, последняя колонка всегда зафиксирована справа через `sticky`): «Редактировать» (`/articles/:id/edit`), «Удалить».
- **Операции над данными:**
  - Серверная пагинация, серверная сортировка и серверная фильтрация (на этапе моков имитируются через функцию-заглушку `fetchData` поверх мок-записей, далее — через реальный API на Node.js + PostgreSQL).
  - Поддержка конфигурации доступных для сортировки и фильтрации колонок (`sortable`, `filterable` и опций фильтрации `filterOptions` — из JSON-настроек с бэкенда).
  - Слот/зона над шапкой таблицы для панели поиска (`Toolbar`, на этапе W10 — AI-фильтр на естественном языке `POST /api/articles/ai-filter` без промежуточной мок-имитации).
- **Нефункциональные требования:**
  - Объём мок-данных: 25 статичных записей в `mockArticlesDTO.ts` (достаточно для проверки фильтрации, мультисортировки и пагинации до подключения БД).
  - Обязательные состояния UI: `loading`, `empty`, `error`.

**Вне рамок до R1 (перенесено на пост-R1 этап по плану `02-phase-1-dec-feb-2027-v2.md`):**
- Перенос чистого ядра `shared/lib/table`, composable и компонента таблицы во `vue/` (вертикальный срез R1 строится только на React).
- Unit-тесты чистого ядра `shared/lib/table` (перенесены на этап полировки после R1).
- Доступность с клавиатуры (`a11y`).
- Изменение порядка строк и колонок перетаскиванием (drag-and-drop).
- Скрытие колонок и изменение ширины колонок/строк мышкой.
- Пользовательский выбор прибитых влево/вправо колонок.
- Выбор строк чекбоксами (одной или всех в шапке).
- Inline-редактирование ячеек и копирование строки выше/ниже.

---

### Шаг A — Architecture (Слои и ответственность)

Архитектура строится по принципу однонаправленного потока данных и разделения слоёв (`pages → features → shared`):

1. **Чистое ядро (`shared/lib/table`):**
   - Не зависит от React/Vue (не содержит импортов из `'react'`, пропсы UI-компонентов вынесены в `shared/ui/DataTable/types/`) и не выполняет сетевых запросов (`fetch`).
   - Содержит типы таблицы и чистые функции:
     - переключение цикла сортировки (`none → asc → desc → none`) в формате JSON:API и получение направления сортировки конкретной колонки;
     - переключение значений фильтров в словаре колонок;
     - обновление параметров пагинации (`page`, `limit`) и расчёт сквозного номера строки `(page - 1) * limit + rowIndex + 1`;
     - нормализация параметров таблицы (`ITableQueryParams`) для передачи в загрузчик.
2. **Универсальный адаптер (`useDataTable` в `shared/lib/table/hooks/` в React / composable во Vue на пост-R1):**
   - Хранит реактивное состояние параметров (`pagination: { page, limit, total }`, `sort`, `filters`), конфигурации колонок (`columns`), данных (`rows`) и статуса запроса (`status`, `error`).
   - Принимает снаружи функции `fetchConfig()`, `fetchData(params, signal)` и `deleteRow(rowId)` (принцип инверсии зависимостей — SOLID **D**): хук оперирует только стандартизированными контрактами и ничего не знает об URL эндпоинтов, сущности `Article` или UI-разметке колонок.
   - При действиях пользователя вызывает чистые функции ядра для расчёта нового состояния, сбрасывает `page = 1` при изменении сортировки, фильтров или лимита и запускает `fetchData(nextParams, signal)`.
3. **UI-компоненты (`shared/ui/Dropdown/` + `shared/ui/DataTable/components/` + `shared/ui/DataTable/types/`):**
   - Универсальный поповер `Dropdown` (`shared/ui/Dropdown/`): управляет открытием/закрытием по клику вне (`pointerdown`), опциональным закрытием при клике на контент (`closeOnContentClick`) и автовыравниванием по правому краю (`alignRight` через `useLayoutEffect` + `getBoundingClientRect()`), чтобы меню не выходило за пределы viewport.
   - Глупый (presentational) компонент `DataTable` со стилями CSS Modules (`DataTable.module.css`, `Sort.module.css`, `Filters.module.css`, `Pagination.module.css`), разбитый на подкомпоненты: контейнер с ветками `loading / error / empty`, слот панели инструментов (`toolbar`), хедер (заголовки колонок из `columns`, кнопки сортировки `<Sort />` при `isSortable`, выпадающие фильтры `<Filters />` поверх `<Dropdown />` при `isFilterable && filterOptions`), тело таблицы (опциональная первая колонка с номером строки, ячейки данных с поддержкой `renderCell` и правая `sticky`-колонка действий через `renderActions`) и подвал пагинации `<Pagination />`.
   - Получает все данные и колбэки через пропсы; сам решает, как отрисовывать служебные UI-колонки, не меняя серверный конфиг `columns`.
4. **Фича и страница (`features/articles` + `pages/Articles.tsx`):**
   - `features/articles/api` инкапсулирует адреса API и реализацию `fetchConfig`, `fetchData` и `deleteArticle` (сейчас — мок-функции, в январе 2027 — HTTP-запросы к Node.js + PostgreSQL).
   - `features/articles/components/` содержит привязанные к сущности статьи UI-компоненты: `RenderActions` (меню действий строки поверх `<Dropdown />` с переходом через `buildPath('articleEdit', { id })` и вызовом `deleteRow`) и `Toolbar` (слот поисковой строки для AI-фильтра на этапе W10).
   - `Articles.tsx` связывает `useDataTable`, компонент `DataTable`, `<Toolbar />` в `toolbar` и `<RenderActions />` в `renderActions`.

---

### Шаг D — Data Model (Зафиксировано 10.12.2026, уточнено 15.12.2026, 22.12.2026, 23.12.2026, 24.12.2026 и 25.12.2026)

**Разделение запросов:**
1. `GET api/data-table/config/:entity` (например, `api/data-table/config/articles`) — запрашивается один раз при инициализации и кэшируется до перезагрузки страницы. Возвращает массив конфигураций колонок `IColumnConfig[]` (включая опциональный массив `filterOptions` для фильтруемых колонок, чтобы не делать отдельные сетевые запросы при клике по фильтру).
2. `GET api/data-table/data/:entity` (например, `api/data-table/data/articles?sort=id,-createdAt&filter[category]=react,vue&page=3&limit=10`) — запрашивается при каждом изменении состояния таблицы.

**Типы чистого ядра фронтенда (`react/src/shared/lib/table/types/table.type.ts` — без React-зависимостей):**
```ts
export interface IColumnConfigFilterOptions {
  label: string;
  value: string;
}

export interface IColumnConfig {
  id: number;
  name: string;
  label: string;
  isSortable: boolean;
  isFilterable: boolean;
  filterOptions?: IColumnConfigFilterOptions[];
  order: number;
}

export interface IPaginationState {
  page: number;
  limit: number;
  total: number;
}

// Компактный формат в стиле стандарта JSON:API:
// префикс '-' означает убывание ('desc'), отсутствие префикса — возрастание ('asc').
// Сразу готов к сериализации в query-строку (?Sort=status,-createdAt) и жёстко хранит приоритет колонок.
export type TSortState = string[]; // Пример: ['status', '-createdAt']

// Словарь «имя колонки -> массив выбранных значений» (единый тип string[] без ветвлений string | string[])
export type TFiltersState = Record<string, string[]>; // Пример: { tag: ['method', 'hook'] }

export type TTableStatus = 'loading' | 'success' | 'error';

export interface ITableQueryParams {
  page?: number;
  limit?: number;
  sort?: TSortState;
  filters?: TFiltersState;
}

export interface ITableResponse<TData> {
  data: TData[];
  meta: IPaginationState;
}

export type TUpdateSort = (column: string, sortState: TSortState) => TSortState;

export type TGetColumnSortDirection = (
  column: string,
  sortState: TSortState,
) => 'asc' | 'desc' | undefined;

export type TUpdateFilter = (
  value: string,
  column: string,
  filterState: TFiltersState,
) => TFiltersState;

export type TUpdatePagination = (
  page: number,
  limit: number,
  pagination: IPaginationState,
) => IPaginationState;

export type TGetRowNumber = (page: number, limit: number, rowIndex: number) => number;
```

---

### Шаг I — Interface *(зафиксировано 11.12.2026; ядро реализовано 15.12.2026; хук реализован 23.12.2026; UI-типы перенесены в `shared/ui/DataTable/types` 25.12.2026)*

**1. Чистое ядро (`shared/lib/table` — реализовано в `react/src/shared/lib/table/`):**
- `updateSort: TUpdateSort` — переключает цикл сортировки по колонке (`none → asc → desc → none`) в массиве строк формата JSON:API (`updateSort.ts`).
- `getColumnSortDirection: TGetColumnSortDirection` — возвращает текущее направление сортировки колонки (`'asc' | 'desc' | undefined`) для отрисовки стрелок в UI-шапке (`getColumnSortDirection.ts`).
- `updateFilter: TUpdateFilter` — toggle значения в массиве выбранных чекбоксов колонки (если `value` нет — добавить; если есть — снять; при пустом массиве — удалить ключ `column` из словаря `TFiltersState` через деструктуризацию) (`updateFilter.ts`).
- `updatePagination: TUpdatePagination` — обновляет текущую страницу и лимит с защитой `Math.max(1, ...)` (`updatePagination.ts`).
- `getRowNumber: TGetRowNumber` — вычисляет сквозной номер строки `rowIndex + 1 + (page - 1) * limit` (`getRowNumber.ts`).

**2. Хук `useDataTable<TData>` (`react/src/shared/lib/table/hooks/useDataTable.ts` — реализовано 23.12.2026):**
- **Входные аргументы (`IUseDataTableOptions<TData>`):**
  - `fetchConfig: () => Promise<IColumnConfig[]>` — загрузка конфигурации колонок (без аргументов, вызывается один раз при инициализации).
  - `fetchData: (params?: ITableQueryParams, signal?: AbortSignal) => Promise<ITableResponse<TData>>` — загрузка строк таблицы с поддержкой отмены запроса через `AbortSignal` (первый вызов идёт без параметров — сервер возвращает 1-ю страницу с дефолтным лимитом; последующие вызовы передают актуальные `{ page, limit, sort, filters }` и `signal`).
  - `deleteRow?: (rowId: number | string) => Promise<void>` — опциональный метод удаления строки с последующим перезапросом текущей страницы данных.
- **Возвращаемый объект (`IUseDataTableReturn<TData>`):**
  - Состояние данных и конфигурации:
    - `columns: IColumnConfig[]` — массив колонок из `fetchConfig` (в исходном виде без UI-заглушек);
    - `rows: TData[]` — записи текущей страницы;
    - `status: TTableStatus` (`'loading' | 'success' | 'error'`) — текущий статус загрузки;
    - `error: string | null` — текст ошибки при `status === 'error'`.
  - Состояние параметров таблицы:
    - `sort: TSortState` — текущее состояние сортировки (`string[]`);
    - `filters: TFiltersState` — текущее состояние фильтров (`Record<string, string[]>`);
    - `pagination: IPaginationState` — текущие `{ page, limit, total }`.
  - Методы управления:
    - `handleSort: (column: string) => Promise<void>` — пересчитывает `sort` через `updateSort`, сбрасывает `page = PAGE` и вызывает `fetchData`;
    - `handleFilters: (column: string, value: string) => Promise<void>` — пересчитывает `filters` через `updateFilter`, сбрасывает `page = PAGE` и вызывает `fetchData`;
    - `setPage: (page: number) => Promise<void>` — обновляет текущую страницу и вызывает `fetchData`;
    - `setLimit: (limit: number) => Promise<void>` — обновляет лимит записей на странице, сбрасывает `page = PAGE` и вызывает `fetchData`;
    - `deleteRow?: (rowId: number | string) => Promise<void>` — вызывает переданный колбэк удаления и перезагружает данные текущей страницы.
  - *Примечание по границе ответственности:* `useDataTable` работает только со серверным DTO (`IColumnConfig[]` и `TData[]`) и не подмешивает служебные UI-колонки (номер строки, действия) в конфиг. Редактирование строки (`editRow`) является навигацией страницы (`/articles/:id/edit`), а не частью универсального хука.

**3. UI-компонент `<DataTable<TData extends { id: number | string }> />` (`IDataTableProps<TData>` в `react/src/shared/ui/DataTable/types/`, компоненты в `react/src/shared/ui/DataTable/components/`):**
- **Данные и состояния:** `columns`, `rows`, `sort`, `filters`, `pagination`, `status`, `error`.
- **Колбэки:** `onSortChange`, `onFilterChange`, `onPageChange`, `onLimitChange`, `onDeleteRow?`.
- **Визуальные слоты и кастомизация ячеек:**
  - `toolbar?: ReactNode` — слот над шапкой таблицы для панели поиска (`<Toolbar />` из `features/articles/components/Toolbar/`);
  - `showRowNumber?: boolean` — отрисовка служебной первой колонки со сквозным номером строки через `getRowNumber`;
  - `renderCell?: Record<string, (row: TData, rowIndex: number) => ReactNode>` — кастомный рендер ячейки для конкретной колонки данных (внутри цикла по `columns` вызывается `renderCell[col.name](row, rowIndex)`, если задан, иначе выводится `String(row[col.name] ?? '')`);
  - `renderActions?: (row: TData) => ReactNode` — рендер-пропс для правой `sticky`-колонки действий (`<RenderActions />` поверх `<Dropdown />`), куда страница передаёт кнопки с методами из своего замыкания (навигация на редактирование, удаление через `deleteRow` из хука).

---

### Шаг O — Optimizations *(зафиксировано 11.12.2026; реализовано в `useDataTable` 23.12.2026; уточнено 25.12.2026, 29.12.2026 и 31.12.2026)*
- **Сброс страницы:** при изменении сортировки, фильтров или `limit` текущая страница сбрасывается на `page = 1` (`PAGE`).
- **Пустой результат и ошибка:** при `status === 'success'` и `rows: []` вместо строк тела выводится заглушка «Нет данных» (шапка и панель фильтров остаются доступными, чтобы можно было снять фильтр); при `status === 'error'` выводится человекочитаемый текст ошибки с сервера без сброса текущих фильтров/сортировки.
- **Защита от гонки запросов и строгого режима (Race Condition & StrictMode):**
  - В `useEffect` инициализации используется локальный флаг отмены `let ignore = false` в cleanup-функции (по рекомендации React 19 `react-hooks/set-state-in-effect`).
  - В `loadData` перед каждым запросом вызывается `abortController.current?.abort()`, создаётся локальный `localAbortController = new AbortController()`, его `signal` передаётся в `fetchData(params, signal)`, а в `catch` проверяется `localAbortController.signal.aborted`.
  - **Отзывчивый UI без блокировки контролов при `status === 'loading'` (уточнено 25.12.2026 и 31.12.2026):** контролы сортировки, фильтров и пагинации остаются доступными во время загрузки (оптимистичный отклик параметров, принятый в TanStack Table / Ant Design / MUI), так как новый запрос автоматически отменяет предыдущий через `AbortController`; состояние загрузки отображается визуально полупрозрачностью тела таблицы (`opacity: 0.5`). Блокировка (`disabled`) применяется только к кнопкам деструктивных мутаций (удаление).
- **Позиционирование выпадающих списков относительно границ viewport (29.12.2026):** в `Dropdown` перед отрисовкой кадра в `useLayoutEffect` выполняется замер `getBoundingClientRect().right > document.documentElement.clientWidth`; если поповер выходит за правый край экрана, применяется `alignRight` (`right: 0`) без визуального скачка, а при закрытии флаг сбрасывается.
- **Управляемый ввод номера страницы в `Pagination` без лишних ререндеров (30–31.12.2026):** поле прямого ввода страницы использует черновик `draft ?? pagination.page` (вместо дублирования пропса в стейт через `useEffect`), ограничивает ввод сверху `maxPageNumber = Math.ceil(pagination.total / pagination.limit)` и сбрасывает `draft` в `null` при `onBlur`.

**Трассировка сценария (пройдена 11.12.2026 — клик по сортировке `createdAt` на 3-й странице):**
1. Если `col.isSortable === false`, клик в шапке неактивен; иначе UI вызывает `onSortChange('createdAt')` (`handleSort` в хуке `useDataTable`).
2. `handleSort` вызывает чистую функцию `nextSort = updateSort('createdAt', sort)` (возвращает обновлённый массив `TSortState`), фиксирует `page: PAGE` (`1`) и отменяет предыдущий запрос через `AbortController`.
3. Хук переводит `status = 'loading'` (тело таблицы визуально приглушается, контролы остаются отзывчивыми) и делает один вызов `fetchData({ page: 1, limit, sort: nextSort, filters }, signal)`.
4. При успехе обновляются `rows`, `pagination` и `status = 'success'`, шапка перерисовывает индикатор через `getColumnSortDirection('createdAt', sort)`; при ошибке — выставляется `status = 'error'` и `error` без сброса `sort`/`filters`.

---

## 2. Принятые решения (ADR)

### ADR-001: Серверная модель сортировки, пагинации и фильтрации с первого дня
- **Решение:** сразу проектировать `DataTable` как управляемый (controlled) компонент с серверным контрактом, а на время моков имитировать выборку в `features/articles/api`.
- **Почему:** в реальном проекте и сортировка, и пагинация, и фильтрация работают на сервере; клиентская реализация в ядре потребовала бы переписывания при переходе на бэкенд.
- **Цена:** в `shared/lib/table` остаётся только управление параметрами запроса и математика пагинации, а мок-логика сортировки/фильтрации пишется в слое моков фичи.

### ADR-002: Инверсия зависимостей в `useDataTable` через колбэк `fetchData`
- **Решение:** хук `useDataTable` живёт в `shared/lib/table/hooks/` (не реэкспортируется из корневого `shared/lib/table/index.ts`, чтобы не тащить React-зависимости при переносе ядра во Vue на пост-R1 этапе) и принимает `fetchData(query, signal)` извне вместо прямых вызовов API внутри себя или внутри чистого ядра.
- **Почему:** соблюдается правило слоёв (`shared` не знает о `features/articles`) и принцип SOLID (Dependency Inversion) — хук остаётся переиспользуемым для любой таблицы.
- **Цена:** страница или фича сама связывает хук с конкретным API-методом.

### ADR-003: Формат сортировки `TSortState = string[]` в стиле JSON:API и словарь фильтров
- **Решение:** хранить сортировку как массив строк `['status', '-createdAt']`, а фильтры — как словарь `Record<string, string[]>`.
- **Почему:** массив строк жёстко сохраняет приоритет множественной сортировки и напрямую ложится в query-строку (`?sort=status,-createdAt`), а словарь избавляет от линейного поиска по массиву объектов при переключении чекбоксов фильтров (порядок фильтров для `AND` не важен).
- **Цена:** для определения направления сортировки конкретной колонки в шапке нужен небольшой хелпер-парсер префикса `'-'` в чистом ядре.

### ADR-004: Разделение серверного конфига колонок и служебных UI-колонок (11.12.2026)
- **Решение:** хук `useDataTable` отдаёт массив колонок `IColumnConfig[]` в том виде, в каком он пришёл с сервера (с опциональными `filterOptions` из справочников), а служебные колонки (сквозной номер строки и `sticky`-колонка действий) подключаются на уровне `<DataTable />` через `showRowNumber` и рендер-пропс `renderActions`.
- **Почему:** не смешиваются типы данных DTO и UI-заглушки без полей/сортировки, не делаются лишние сетевые запросы при клике на фильтр, а сам хук остаётся переиспользуемым в таблицах без нумерации или без меню действий.
- **Цена:** в `<DataTable />` добавляются отдельные пропсы `showRowNumber`, `renderCell` и `renderActions`.

### ADR-005: Полная изоляция чистого ядра `shared/lib/table/types/` от React-типов (25.12.2026)
- **Решение:** удалить импорт `ReactNode` и `IDataTableProps` из `shared/lib/table/types/table.type.ts`, перенеся контракты UI-компонентов в `shared/ui/DataTable/types/`.
- **Почему:** гарантирует перенос `shared/lib/table` во `vue/` копированием без единой правки на пост-R1 этапе и соблюдает границу между фреймворк-независимым ядром и React UI-слоем.
- **Цена:** появляется отдельный модуль типов в папке UI-компонента.

### ADR-006: Отказ от мок-логики для AI-поиска в `Toolbar` (31.12.2026)
- **Решение:** оставить `Toolbar` (`features/articles/components/Toolbar/`) как UI-слот без имитации LLM-парсинга на стороне моков и подключить его напрямую к реальному эндпоинту (`POST /api/articles/ai-filter`) на этапе W10.
- **Почему:** мок-имитация естественного языка не отражает работу реального LLM-эндпоинта и не переиспользуется в бэкенде, в отличие от фильтрации/сортировки в `fetchData`.
- **Цена:** текстовый поиск по естественному языку заработает после подключения LLM API в феврале 2027.

---

## 3. План реализации (обновлён 31.12.2026 по `02-phase-1-dec-feb-2027-v2.md`)

- **Сессия 1 (Ср, 09.12.2026) — Выполнено:** шаги **R** и **A** по RADIO-мини.
- **Сессия 2 (Чт, 10.12.2026) — Выполнено:** закрыт шаг **D** (модель данных, эндпоинты `config` / `data`, формат JSON:API для сортировки) и зафиксированы контракты чистого ядра и входа хука на шаге **I**.
- **Сессия 3 (Пт, 11.12.2026) — Выполнено:** полностью закрыт цикл **RADIO** (шаги **I**, **O**, трассировка) и написаны файлы типов чистого ядра `react/src/shared/lib/table/types/table.type.ts` и `index.ts`.
- **Сессия 4 (Пн, 14.12.2026) — Выполнено:** реализованы и отрефакторены чистые функции сортировки `updateSort.ts` и `getColumnSortDirection.ts` в `react/src/shared/lib/table/`.
- **Сессия 5 (Вт, 15.12.2026) — Выполнено:** завершено чистое ядро `react/src/shared/lib/table/` (`updateFilter.ts`, `updatePagination.ts`, `getRowNumber.ts`, `index.ts`, функциональные типы в `table.type.ts` и `TFiltersState = Record<string, string[]>`), настроено правило ESLint `@typescript-eslint/no-unused-vars`. Unit-тесты ядра перенесены на пост-R1 этап ради сохранения темпа.
- **Сессии 6–8 (Ср–Пт, 16–18.12.2026) — Выполнено:**
  - зафиксированы типы `IArticle` и `IArticleDTO` (`react/src/features/articles/types/`);
  - созданы статичные моки в `react/src/features/articles/api/mock/` (`mockDictionaries.ts`, `mockArticles.ts`, `mockArticlesConfig.ts`, `mockArticlesDTO.ts` на 25 записей);
  - реализованы `randomDelay` (`shared/helpers`), `fetchConfig` (`features/articles/api/fetchConfig.ts`) и базовая выборка `fetchData` (`features/articles/api/fetchData.ts`).
- **Сессия 9 (Пн, 21.12.2026, старт W03) — Выполнено:** полностью закрыт слой мок-API статей (`react/src/features/articles/api/`):
  - в `fetchData.ts` добавлен регистронезависимый поиск по подстроке `title` (от 3 символов с `.trim()`) в комбинации по `AND` с фильтрами по скалярным полям и массивам тегов;
  - в `mockArticlesDTO.ts` добавлено изменяемое in-memory состояние списка с функциями `getMockArticlesDTO`, `deleteMockArticle` и `restoreMockArticles`;
  - согласован контракт `TDeleteArticle = (articleId: number | string) => Promise<void>` и необязательный `params?: ITableQueryParams` в `TFetchData` (`api.type.ts`), реализован `deleteArticle.ts`.
- **Сессия 10 (Вт, 22.12.2026, W03) — Выполнено:** заложен каркас React-адаптера `useDataTable` (`react/src/shared/lib/table/hooks/useDataTable.ts`) и инициализация через `Promise.all` с флагом отмены `ignore`.
- **Сессия 11 (Ср, 23.12.2026, W03) — Выполнено:**
  - завершён React-адаптер `useDataTable` (`react/src/shared/lib/table/hooks/useDataTable.ts`): добавлены защита от гонки запросов через `AbortController` + `useRef`, передача `signal` в `fetchData` (и поддержка `AbortSignal` в `features/articles/api/fetchData.ts`), обработчики `handleSort`, `handleFilters`, `setPage`, `setLimit` (со сбросом `page = PAGE`) и удаление строки `deleteRow` (с `try / catch` без отмены мутации);
  - добавлены `TTableStatus` и интерфейс пропсов `IDataTableProps<TData>` в `react/src/shared/lib/table/types/table.type.ts`;
  - заложен базовый каркас компонента `react/src/shared/ui/DataTable/DataTable.tsx` и `index.ts`.
- **Сессия 12 (Чт, 24.12.2026, W03) — Выполнено:**
  - в `IColumnConfig` (`table.type.ts`) и `mockArticlesConfig.ts` добавлено поле `filterOptions` из `mockDictionaries.ts` (для `category`, `status`, `tags`; для `title` и `author` `isFilterable: false`);
  - выбран CSS Modules (`*.module.css`) для быстрой сборки до R1;
  - UI-компоненты таблицы перенесены из `shared/lib/table/components/` в `react/src/shared/ui/DataTable/components/` (`DataTable/DataTable.tsx`, `DataTable/DataTable.module.css`, `Filters/Filters.tsx`, `index.ts`);
  - в `DataTable.tsx` добавлено ограничение дженерика `TData extends { id: number | string }`, отрисовка иконок сортировки (`↑` / `↓` / `↕`), вызов `onSortChange`, интеграция `<Filters />` и безопасный рендер ячеек (`renderCell` + fallback).
- **Сессия 13 (Пт, 25.12.2026, закрытие W03 `5 / 5`) — Выполнено:**
  - очищены типы чистого ядра `react/src/shared/lib/table/types/table.type.ts` от импортов React (`ReactNode`, `IDataTableProps` перенесены в `react/src/shared/ui/DataTable/types/`, добавлен `IColumnConfigFilterOptions`);
  - завершён управляемый компонент `Filters.tsx` + `Filters.module.css` (чекбоксы опций, индикация активного фильтра, toggle по кнопке и закрытие по `pointerdown` вне поповера при `isOpen`);
  - в `DataTable.tsx` + `DataTable.module.css` добавлены условный рендер кнопок сортировки и фильтров (`isSortable`, `isFilterable && filterOptions`), колонки `showRowNumber` и `renderActions`, вывод ошибки и визуальная индикация загрузки (`opacity: 0.5` без блокировки контролов);
  - заложен каркас `Dropdown.tsx` + `Dropdown.module.css` и подключён `<DataTable />` на странице `react/src/pages/Articles.tsx`.
- **Сессии 14–15 (Пн–Вт, 28–29.12.2026, W04 `2 / 4`) — Выполнено:**
  - выделен универсальный компонент `react/src/shared/ui/Dropdown/Dropdown.tsx` + `Dropdown.module.css` (автовыравнивание по правому краю `alignRight` через `useLayoutEffect` + `getBoundingClientRect()` со сбросом `isRightMode` при закрытии, закрытие по `pointerdown` вне компонента и `closeOnContentClick`);
  - на `<Dropdown />` переведены `Filters.tsx` и `RenderActions.tsx` + `RenderActions.module.css`, управление сортировкой вынесено в `react/src/shared/ui/DataTable/components/Sort/Sort.tsx` + `Sort.module.css`;
  - подключены глобальные стили в `react/src/index.css` (`font-family: Arial, sans-serif` и CSS-переменная `--color-active: #b40000`).
- **Сессии 16–17 (Ср–Чт, 30–31.12.2026, закрытие W04 `4 / 4`) — Выполнено (фронтенд-срез на моках завершён):**
  - реализован управляемый компонент пагинации `react/src/shared/ui/DataTable/components/Pagination/Pagination.tsx` + `Pagination.module.css` (кнопки «Назад» / «Вперёд», прямой ввод номера страницы через черновик `draft ?? pagination.page` со сбросом в `onBlur` и ограничением `maxPageNumber`, выбор лимита `5 / 10 / 30 / Все`) и подключён в `DataTable.tsx`;
  - `RenderActions.tsx` перенесён в фичу `react/src/features/articles/components/RenderActions/`, подключена навигация на страницу редактирования через `buildPath('articleEdit', { id })` и удаление строки через `deleteRow(row.id)`;
  - создан компонент-слот `react/src/features/articles/components/Toolbar/Toolbar.tsx` + `Toolbar.module.css` и подключён в `Articles.tsx` (принят ADR-006 об отказе от мок-имитации AI-поиска).
- **Следующая сессия после новогоднего отдыха (Пт, 08.01.2027, старт W05):** старт бэкенд-блока (`Node.js + PostgreSQL`: теория HTTP/REST, архитектура Node.js, поднятие Fastify/Express + TS, схема БД, миграции, сиды, `GET /api/data-table/config/articles`, `GET /api/data-table/data/articles`, `DELETE /api/articles/:id`; мелкие UI-штрихи `getRowNumber`, `empty` и `toolbar` в `DataTable.tsx` дорабатываются при интеграции с реальным API).
- **Далее (февраль 2027):** деплой каркаса фронта и бэка (W09) и подключение поля AI-поиска в `Toolbar` таблицы (`POST /api/articles/ai-filter` в W10).
- **Пост-R1 (после начала марта 2027):** перенос чистого ядра `shared/lib/table` во `vue/` без правок, создание Vue-адаптера и компонента таблицы, а также написание unit-тестов ядра.
