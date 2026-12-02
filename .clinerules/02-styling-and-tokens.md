# Стилизация и дизайн-токены (Tailwind v4)

## 1. Строгий запрет на сырые цвета

В `src/styles/globals.css` через `@theme inline` включена строго целевая генерация утилит.

- **ЗАПРЕЩЕНО** использовать стандартные цвета Tailwind (`zinc-*`, `slate-*`, `gray-*`, `neutral-*`, `amber-*`, `sky-*`, `rose-*` и т.д.) и произвольные hex-цвета в классах компонентов.
- **РАЗРЕШЕНО** использовать только семантические токены темы строго по их назначению:
  - **Текст (`text-*`):** `text-theme-primary`, `text-theme-muted`, `text-theme-accent`, `text-theme-on-accent`, `text-intent-danger`, `text-intent-warning`, `text-intent-success`, `text-intent-info`.
  - **Фон (`bg-*`):** `bg-theme-sunken`, `bg-theme-base`, `bg-theme-raised`, `bg-theme-accent`, `bg-theme-accent-hover`, `bg-theme-on-accent`, `bg-shade-hover`, `bg-shade-active`, `bg-intent-danger`, `bg-intent-warning`, `bg-intent-success`, `bg-intent-info`.
  - **Границы (`border-*`):** `border-theme-base`, `border-theme-accent`, `border-intent-danger`, `border-intent-warning`, `border-intent-success`, `border-intent-info`.
  - **Обводка фокуса (`outline-*`):** `outline-theme-accent` — используй в `focus-visible:outline-*` для индикации клавиатурного фокуса (WCAG 2.1 Focus Visible).

## 2. Правила tailwind-variants (`*.variants.ts`)

- Кит спроектирован в **плотной компоновке (dense layout)**: базовый размер контролов `md` = `h-8` (32px), базовый `gap` = `2` (8px), скругления преимущественно `rounded-sm`.
- Для интерактивных элементов (кнопки, пункты меню, опции списков, ссылки) используй кастомную утилиту `interactive-shade` из `src/styles/utilities.css` для hover/active состояний.
- Для компонентов с несколькими внутренними элементами используй `slots` в `tv({ slots: { ... } })`.
- Всегда передавай пользовательский `className` в вызов функции стилей (например, `buttonStyles({ variant, size, className })` или `styles.base({ className })`), чтобы `tailwind-variants` корректно мерджил классы.
- **Индикация клавиатурного фокуса (WCAG 2.1 Focus Visible):** каждый интерактивный элемент обязан иметь фокус-ринг `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-accent`. Для составных контролов с обёрткой (`Input`, `Combobox`, `FileDropzone`) ринг навешивается на обёртку через `focus-within:outline-*`; для активных пунктов списков (`Listbox`/`Combobox`-опции, `Menu`) — на сам пункт через `data-focus:outline-*` (состояние Headless UI). Внутри контейнеров с `overflow-hidden`/`overflow-auto` используй внутренний ринг (`-outline-offset-2`), чтобы обводку не обрезало.
