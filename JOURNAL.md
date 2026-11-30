# JOURNAL — admin-templates

Журнал прогресса учебного проекта.

## 25.11.2026 — Роутинг (код, ядро)

- Установил `react-router` (`^8.5.3`) в проект `react/`.
- Реализовал `createBuildPath` без использования `as` — через расширение типа первого элемента
  rest-кортежа аннотацией `Record<string, string> | undefined`.
- Реализовал `checkAccess` и разобрал нюанс вывода дженериков в TypeScript: перенос
  `<Config extends TRouterConfig>` на уровень сигнатуры функции позволил компилятору вывести
  `Config` из массива `guards` и избежать схлопывания `TPageKey<TRouterConfig>` в `never`.

## 30.11.2026 — Роутинг (код, ядро)

- Разобрал механизм обратного вывода типов (reverse inference) по гомоморфному mapped-типу
  в `TCheckAccess`.
- Реализовал `getMenuItems` с вынесенным на уровень модуля type guard `isPageKey` без использования `as`.
- Обновил `TCreateGuard` в `router.type.ts` (перенёс `<Config extends TRouterConfig>` на уровень
  сигнатуры функции), реализовал `requireAuth` и реэкспорт `index.ts` без привязки к конфигу `routes`.
