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

- Реализовал `getMenuItems` с локальным type guard `isPageKey` без использования `as`.
- Обновил `TCreateGuard` (перенёс `<Config>` после `=`) и написал `requireAuth` без привязки к `routes`.

## 04.12.2026 — Роутинг (ядро, конфиг, сессия, начало app)

- Дописал `guestOnly` — чистые функции ядра роутинга (`shared/lib/router`) полностью готовы.
- Привёл `shared/config/router.config.ts` к маршрутам ТЗ и привязал фабрики `buildPath` и `menuItems`.
- Реализовал заглушку сессии `features/auth/getSession.ts` с кэшем, задержкой, пробросом ошибок и `loginMock` / `logoutMock`.
- Создал `app/config/guards.config.ts` и разобрал, почему в `TCreateGuard` нужно явно передавать `<typeof routes>` (через `import type`).

## 07.12.2026 — Роутинг (страницы, middleware, черновик адаптера)

- Создал страницы-заглушки (`Login`, `Articles`, `ArticleCreate`, `ArticleEdit`, `Comments`, `NotFound`)
  и типизированный маппинг `app/config/pages.config.ts`.
- Добавил `TStaticPageKey<Config>` в `shared/lib/router/types` для проверки на этапе компиляции, что
  редиректы в guards ведут только на статичные страницы без `:params`.
- Реализовал `sessionContext`, `createAuthMiddleware` и `createGuardMiddleware` на контрактах
  `react-router` v8 и собрал черновик адаптера `createRoutes`.

## 08.12.2026 — Роутинг (завершение адаптера, лейаут, проверка в браузере)

- Доработал адаптер `createRoutes`: разделил `protectedChildren` (под `Layout`) и `publicChildren`
  (редиректы, `/login`, catch-all `*`), устранил ошибки замыкания в `loader` редиректа.
- Собрал базовый `Layout` (`NavLink` из `menuItems`, кнопка выхода через `logoutMock`, `<Outlet />`) и
  подключил `createBrowserRouter` + `RouterProvider` в `App.tsx`.
- Проверил все сценарии навигации, редиректов, 404 и выхода в браузере — этап роутинга React завершён в срок.
