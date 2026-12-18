# DataTable — дизайн и план реализации

Модуль универсальной таблицы данных (`shared/lib/table` + `shared/ui/DataTable`) и её применение на странице `/articles`. Статус: **цикл RADIO полностью закрыт (11.12.2026); чистое ядро `react/src/shared/lib/table/` полностью реализовано (15.12.2026); статичные моки и базовая выборка `fetchConfig` / `fetchData` в `react/src/features/articles/api/` реализованы (18.12.2026)**.

---

## 1. Проектирование по RADIO-мини

### Шаг R — Requirements (Требования и границы)

**Входит в базовую версию (вертикальный срез `/articles`):**
- **Колонки таблицы статей:**
  1. Сквозной порядковый номер строки (не меняется при сортировке, считается от текущей страницы).
  2. ID статьи.
  3. Название статьи.
  4. Категория.
  5. Статус (вычисляется по `publishedAt`).
  6. Теги.
  7. Дата создания (`createdAt`).
  8. Дата редактирования (`updatedAt`).
  9. Меню действий (`morevert`, последняя колонка всегда зафиксирована справа через `sticky`): «Редактировать» (`/articles/:id/edit`), «Удалить» (через подтверждение в Modal).
- **Операции над данными:**
  - Серверная пагинация, серверная сортировка и серверная фильтрация (на этапе моков имитируются через функцию-заглушку `fetchData` поверх мок-записей).
  - Поддержка конфигурации доступных для сортировки и фильтрации колонок (`sortable`, `filterable` — в том числе из JSON-настроек с бэкенда).
  - Слот/зона над шапкой таблицы для панели поиска (в дальнейшем — AI-фильтр на естественном языке).
- **Нефункциональные требования:**
  - Объём мок-данных: 50 записей (на первом этапе заложено 25 статичных записей в `mockArticlesDTO.ts`).
  - Обязательные состояния UI: `loading`, `empty`, `error`.

**Вне рамок (Out of scope):**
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
   - Не зависит от React/Vue и не выполняет сетевых запросов (`fetch`).
   - Содержит типы таблицы и чистые функции:
     - переключение цикла сортировки (`none → asc → desc → none`) в формате JSON:API и получение направления сортировки конкретной колонки;
     - переключение значений фильтров в словаре колонок;
     - обновление параметров пагинации (`page`, `limit`) и расчёт сквозного номера строки `(page - 1) * limit + rowIndex + 1`;
     - нормализация параметров таблицы (`ITableQueryParams`) для передачи в загрузчик.
2. **Универсальный адаптер (`useDataTable` в React / composable во Vue):**
   - Хранит реактивное состояние параметров (`pagination: { page, limit, total }`, `sort`, `filters`), конфигурации колонок (`columns`), данных (`rows`) и статуса запроса (`status`, `error`).
   - Принимает снаружи функции `fetchConfig()`, `fetchData(params)` и `deleteRow(rowId)` (принцип инверсии зависимостей — SOLID **D**): хук оперирует только стандартизированными контрактами и ничего не знает об URL эндпоинтов, сущности `Article` или UI-разметке колонок.
   - При действиях пользователя вызывает чистые функции ядра для расчёта нового состояния, сбрасывает `page = 1` при изменении сортировки или фильтров и запускает `fetchData(nextParams)`.
3. **UI-компонент (`shared/ui/DataTable`):**
   - Глупый (presentational) компонент, разбитый на подкомпоненты: контейнер с ветками `loading / error / empty`, слот панели инструментов (`toolbar`), хедер (заголовки колонок из `columns`, кнопки сортировки, фильтры), тело таблицы (опциональная первая колонка с номером строки, ячейки данных с поддержкой `renderCell` и правая `sticky`-колонка действий через `renderActions`) и пагинация.
   - Получает все данные и колбэки через пропсы; сам решает, как отрисовывать служебные UI-колонки, не меняя серверный конфиг `columns`.
4. **Фича и страница (`features/articles` + `pages/Articles.tsx`):**
   - `features/articles/api` инкапсулирует адреса API и реализацию `fetchConfig`, `fetchData` и `deleteRow` (сейчас — мок-функции, позже — HTTP-запросы).
   - `Articles.tsx` связывает `useDataTable`, компонент `DataTable`, панель поиска в `toolbar`, кастомный рендер ячеек (`renderCell`) и обработчики действий в `renderActions` («Редактировать» через роутер, «Удалить» через Modal + `deleteRow`).

---

### Шаг D — Data Model (Зафиксировано 10.12.2026, уточнено 15.12.2026)

**Разделение запросов:**
1. `GET api/data-table/config/:entity` (например, `api/data-table/config/articles`) — запрашивается один раз при инициализации и кэшируется до перезагрузки страницы. Возвращает массив конфигураций колонок `IColumn[]`.
2. `GET api/data-table/data/:entity` (например, `api/data-table/data/articles?sort=id,-createdAt&filter[category]=react,vue&page=3&limit=10`) — запрашивается при каждом изменении состояния таблицы.

**Типы фронтенда (`react/src/shared/lib/table/types/table.type.ts`):**
```ts
export interface IColumn {
  id: number;
  name: string;
  label: string;
  isSortable: boolean;
  isFilterable: boolean;
  order: number;
}

export interface IPaginationState {
  page: number;
  limit: number;
  total: number;
}

// Компактный формат в стиле стандарта JSON:API:
// префикс '-' означает убывание ('desc'), отсутствие префикса — возрастание ('asc').
// Сразу готов к сериализации в query-строку (?sort=status,-createdAt) и жёстко хранит приоритет колонок.
export type TSortState = string[]; // Пример: ['status', '-createdAt']

// Словарь «имя колонки -> массив выбранных значений» (единый тип string[] без ветвлений string | string[])
export type TFiltersState = Record<string, string[]>; // Пример: { tag: ['method', 'hook'] }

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

### Шаг I — Interface *(зафиксировано 11.12.2026; ядро реализовано 15.12.2026)*

**1. Чистое ядро (`shared/lib/table` — реализовано в `react/src/shared/lib/table/`):**
- `updateSort: TUpdateSort` — переключает цикл сортировки по колонке (`none → asc → desc → none`) в массиве строк формата JSON:API (`updateSort.ts`).
- `getColumnSortDirection: TGetColumnSortDirection` — возвращает текущее направление сортировки колонки (`'asc' | 'desc' | undefined`) для отрисовки стрелок в UI-шапке (`getColumnSortDirection.ts`).
- `updateFilter: TUpdateFilter` — toggle значения в массиве выбранных чекбоксов колонки (если `value` нет — добавить; если есть — снять; при пустом массиве — удалить ключ `column` из словаря `TFiltersState` через деструктуризацию) (`updateFilter.ts`).
- `updatePagination: TUpdatePagination` — обновляет текущую страницу и лимит с защитой `Math.max(1, ...)` (`updatePagination.ts`).
- `getRowNumber: TGetRowNumber` — вычисляет сквозной номер строки `rowIndex + 1 + (page - 1) * limit` (`getRowNumber.ts`).

**2. Хук `useDataTable<TData>` (входные параметры и возвращаемый интерфейс):**
- **Входные аргументы (`IUseDataTableOptions<TData>`):**
  - `fetchConfig: () => Promise<IColumn[]>` — загрузка конфигурации колонок (без аргументов, вызывается один раз при инициализации).
  - `fetchData: (params?: ITableQueryParams) => Promise<ITableResponse<TData>>` — загрузка строк таблицы (первый вызов идёт без параметров — сервер возвращает 1-ю страницу с дефолтным лимитом; последующие вызовы передают актуальные `{ page, limit, sort, filters }`).
  - `deleteRow?: (rowId: number | string) => Promise<void>` — опциональный метод удаления строки с последующим перезапросом текущей страницы данных.
- **Возвращаемый объект (`IUseDataTableReturn<TData>`):**
  - Состояние данных и конфигурации:
    - `columns: IColumn[]` — массив колонок из `fetchConfig` (в исходном виде без UI-заглушек);
    - `rows: TData[]` — записи текущей страницы;
    - `status: 'loading' | 'success' | 'error'` — текущий статус загрузки;
    - `error: string | null` — текст ошибки при `status === 'error'`.
  - Состояние параметров таблицы:
    - `sort: TSortState` — текущее состояние сортировки (`string[]`);
    - `filters: TFiltersState` — текущее состояние фильтров (`Record<string, string[]>`);
    - `pagination: IPaginationState` — текущие `{ page, limit, total }`.
  - Методы управления:
    - `handleSort: (column: string) => void` — пересчитывает `sort` через `updateSort`, сбрасывает `page = 1` и вызывает `fetchData`;
    - `handleFilter: (column: string, value: string) => void` — пересчитывает `filters` через `updateFilter`, сбрасывает `page = 1` и вызывает `fetchData` (используется и фильтрами в шапке, и компонентом поиска в `toolbar`);
    - `setPage: (page: number) => void` — обновляет текущую страницу и вызывает `fetchData`;
    - `setLimit: (limit: number) => void` — обновляет лимит записей на странице, сбрасывает `page = 1` и вызывает `fetchData`;
    - `deleteRow: (rowId: number | string) => Promise<void>` — вызывает переданный колбэк удаления и перезагружает данные.
  - *Примечание по границе ответственности:* `useDataTable` работает только со серверным DTO (`IColumn[]` и `TData[]`) и не подмешивает служебные UI-колонки (номер строки, действия) в конфиг. Редактирование строки (`editRow`) является навигацией страницы (`/articles/:id/edit`), а не частью универсального хука.

**3. UI-компонент `<DataTable<TData> />` (пропсы и слоты / рендер-пропсы):**
- **Данные и состояния:** `columns`, `rows`, `sort`, `filters`, `pagination`, `status`, `error`.
- **Колбэки:** `onSort`, `onFilter`, `onPageChange`, `onLimitChange`.
- **Визуальные слоты и кастомизация ячеек:**
  - `toolbar?: ReactNode` — слот над шапкой таблицы (например, под панель поиска; переданный компонент вызывает `handleFilter` из хука);
  - `showRowNumber?: boolean` — отрисовка служебной первой колонки со сквозным номером строки через `getRowNumber`;
  - `renderCell?: Record<string, (row: TData, rowIndex: number) => ReactNode>` — кастомный рендер ячейки для конкретной колонки данных (внутри цикла по `columns` вызывается `renderCell[col.name](row, rowIndex)`, если задан);
  - `renderActions?: (row: TData) => ReactNode` — рендер-пропс для правой `sticky`-колонки действий (`morevert`), куда страница передаёт кнопки с методами из своего замыкания (навигация на редактирование, удаление через `deleteRow` из хука).

---

### Шаг O — Optimizations *(зафиксировано 11.12.2026)*
- **Сброс страницы:** при изменении сортировки, фильтров или `limit` текущая страница сбрасывается на `page = 1`.
- **Пустой результат и ошибка:** при `status === 'success'` и `rows: []` вместо строк тела выводится заглушка «Нет данных» (шапка и панель фильтров остаются доступными, чтобы можно было снять фильтр); при `status === 'error'` выводится человекочитаемый текст ошибки с сервера без сброса текущих фильтров/сортировки.
- **Защита от гонки запросов (Race Condition):** перед каждым новым запросом предыдущий незавершённый запрос отменяется через `AbortController` (плюс блокировка контролов сортировки, фильтров и пагинации на время `status === 'loading'`).

**Трассировка сценария (пройдена 11.12.2026 — клик по сортировке `createdAt` на 3-й странице):**
1. Если `col.isSortable === false`, клик в шапке неактивен; иначе UI вызывает `onSort('createdAt')` (`handleSort` в хуке `useDataTable`).
2. `handleSort` вызывает чистую функцию `nextSort = updateSort('createdAt', sort)` (возвращает обновлённый массив `TSortState`), фиксирует `nextPage = 1` и отменяет предыдущий запрос через `AbortController`.
3. Хук переводит `status = 'loading'` (UI блокирует контролы) и делает один вызов `fetchData({ page: 1, limit, sort: nextSort, filters })`.
4. При успехе обновляются `rows`, `pagination` и `status = 'success'`, шапка перерисовывает индикатор через `getColumnSortDirection('createdAt', sort)`; при ошибке — выставляется `status = 'error'` и `error` без сброса `sort`/`filters`.

---

## 2. Принятые решения (ADR)

### ADR-001: Серверная модель сортировки, пагинации и фильтрации с первого дня
- **Решение:** сразу проектировать `DataTable` как управляемый (controlled) компонент с серверным контрактом, а на время моков имитировать выборку в `features/articles/api`.
- **Почему:** в реальном проекте и сортировка, и пагинация, и фильтрация работают на сервере; клиентская реализация в ядре потребовала бы переписывания при переходе на бэкенд.
- **Цена:** в `shared/lib/table` остаётся только управление параметрами запроса и математика пагинации, а мок-логика сортировки/фильтрации пишется в слое моков фичи.

### ADR-002: Инверсия зависимостей в `useDataTable` через колбэк `fetchData`
- **Решение:** хук `useDataTable` живёт в `shared` и принимает `fetchData(query)` извне вместо прямых вызовов API внутри себя или внутри `shared/lib/table`.
- **Почему:** соблюдается правило слоёв (`shared` не знает о `features/articles`) и принцип SOLID (Dependency Inversion) — хук остаётся переиспользуемым для любой таблицы.
- **Цена:** страница или фича сама связывает хук с конкретным API-методом.

### ADR-003: Формат сортировки `TSortState = string[]` в стиле JSON:API и словарь фильтров
- **Решение:** хранить сортировку как массив строк `['status', '-createdAt']`, а фильтры — как словарь `Record<string, string[]>`.
- **Почему:** массив строк жёстко сохраняет приоритет множественной сортировки и напрямую ложится в query-строку (`?sort=status,-createdAt`), а словарь избавляет от линейного поиска по массиву объектов при переключении чекбоксов фильтров (порядок фильтров для `AND` не важен).
- **Цена:** для определения направления сортировки конкретной колонки в шапке нужен небольшой хелпер-парсер префикса `'-'` в чистом ядре.

### ADR-004: Разделение серверного конфига колонок и служебных UI-колонок (11.12.2026)
- **Решение:** хук `useDataTable` отдаёт массив колонок `IColumn[]` в том виде, в каком он пришёл с сервера, а служебные колонки (сквозной номер строки и `sticky`-колонка действий) подключаются на уровне `<DataTable />` через `showRowNumber` и рендер-пропс `renderActions`.
- **Почему:** не смешиваются типы данных DTO и UI-заглушки без полей/сортировки, а сам хук остаётся переиспользуемым в таблицах без нумерации или без меню действий.
- **Цена:** в `<DataTable />` добавляются отдельные пропсы `showRowNumber`, `renderCell` и `renderActions`.

---

## 3. План реализации (обновлён 18.12.2026)

- **Сессия 1 (Ср, 09.12.2026) — Выполнено:** шаги **R** и **A** по RADIO-мини.
- **Сессия 2 (Чт, 10.12.2026) — Выполнено:** закрыт шаг **D** (модель данных, эндпоинты `config` / `data`, формат JSON:API для сортировки) и зафиксированы контракты чистого ядра и входа хука на шаге **I**.
- **Сессия 3 (Пт, 11.12.2026) — Выполнено:** полностью закрыт цикл **RADIO** (шаги **I**, **O**, трассировка) и написаны файлы типов чистого ядра `react/src/shared/lib/table/types/table.type.ts` и `index.ts`.
- **Сессия 4 (Пн, 14.12.2026) — Выполнено:** реализованы и отрефакторены чистые функции сортировки `updateSort.ts` и `getColumnSortDirection.ts` в `react/src/shared/lib/table/`.
- **Сессия 5 (Вт, 15.12.2026) — Выполнено:** завершено чистое ядро `react/src/shared/lib/table/` (`updateFilter.ts`, `updatePagination.ts`, `getRowNumber.ts`, `index.ts`, функциональные типы в `table.type.ts` и `TFiltersState = Record<string, string[]>`), настроено правило ESLint `@typescript-eslint/no-unused-vars`. Unit-тесты ядра пропущены ради сохранения темпа.
- **Сессии 6–8 (Ср–Пт, 16–18.12.2026) — Выполнено:**
  - зафиксированы типы `IArticle` и `IArticleDTO` (`react/src/features/articles/types/`);
  - созданы статичные моки в `react/src/features/articles/api/mock/` (`mockDictionaries.ts`, `mockArticles.ts`, `mockArticlesConfig.ts`, `mockArticlesDTO.ts` на 25 записей);
  - реализованы `randomDelay` (`shared/helpers`), `fetchConfig` (`features/articles/api/fetchConfig.ts`) и `fetchData` (`features/articles/api/fetchData.ts`: фильтрация по скалярным полям и массивам тегов через `Set<string>` и type guard `isKeyInArticle`, предпарсинг `sortOptions`, мультисортировка с приоритетами через `Intl.Collator('ru')` и `compareValues`, расчёт `total` после фильтрации и пагинация срезом `.slice((page - 1) * limit, page * limit)`).
- **Следующий шаг (Пн, 21.12.2026, старт W03, `05:40–08:40`):** дописать поиск по подстроке `title` в `fetchData.ts`, реализовать `deleteRow` в `features/articles/api/` и перейти к React-адаптеру `useDataTable`.
- **Далее (W03):** реализовать UI-компонент `DataTable`, подключить на `/articles` и перенести чистое ядро `shared/lib/table` во `vue/` без правок.
