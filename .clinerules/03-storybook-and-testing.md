# Storybook и тестирование

## 1. Сторисы (`*.stories.tsx`)

- В `.storybook/preview.tsx` настроен глобальный декоратор, который рендерит каждую историю **сразу в двух колонках**: слева `[data-theme="dark"]`, справа `[data-theme="light"]`.
- **Не добавляй** ручные переключатели тем или обертки с жестким фоном в сторисы — компонент должен одинаково корректно выглядеть в обеих колонках.
- Группируй истории в `meta.title` строго по корневым категориям из `.storybook/preview.tsx`:
  `Primitives`, `Layout`, `Actions`, `Forms`, `Navigation`, `Data Display`, `Overlays`, `Feedback` (например, `title: 'Forms/Input'`).
- Для компонента `Icon` используй строковые имена иконок из **Heroicons v2** (`@heroicons/react`).

## 2. Тестирование (Vitest + Playwright)

- Тесты запускаются через `@storybook/addon-vitest` в реальном браузере Chromium (`pnpm test`).
- При добавлении сложной интерактивной логики (модалки, выпадающие списки, фильтрация, формы) пиши `play`-функции в `*.stories.tsx` с использованием `expect`, `userEvent` и `within` из `storybook/test` — они автоматически прогонятся как интеграционные тесты при запуске `pnpm test`.
- Учитывай, что в Storybook `next/link` и `next/image` замоканы через `.storybook/next-link-mock.tsx` и `.storybook/next-image-mock.tsx`.
