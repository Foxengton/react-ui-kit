# Архитектура и структура @foxengton/ui-kit

## 1. Структура папок компонента

Каждый новый компонент размещается в `src/components/<kebab-case-name>/`:

- `<name>.tsx` — основная реализация, пропсы и JSDoc-комментарии (они парсятся скриптом `scripts/context/jsdoc-extractor.mjs`).
- `<name>.variants.ts` — стили на `tailwind-variants` (`tv(...)`) и экспорт типов `VariantProps`.
- `<name>.context.ts` — если компонент составной и требует передачи состояния подкомпонентам.
- `<name>.stories.tsx` — сторисы Storybook (формат CSF3, тег `autodocs` подключен глобально).
- `index.ts` — реэкспорт всего публичного API компонента (`export * from './<name>'; export * from './<name>.variants';`).

**Важно:** `tsup.config.ts` автоматически подхватывает точки входа по маске `src/components/*/index.ts`, а `package.json` мапит их через `"./*"`. При добавлении компонента в `src/components/<name>/index.ts` менять `tsup.config.ts` или `package.json` не нужно.

## 2. Паттерны проектирования компонентов

- **SSR и клиентский код:** в бандл автоматически добавляется баннер `"use client";`, но при работе с `window`/`document` на уровне модуля обязательно делай проверку `typeof window !== 'undefined'`.
- **Нативные атрибуты:** компоненты должны принимать и пробрасывать стандартные HTML-атрибуты (`...props`) на корневой или целевой DOM-элемент.
- **Полиморфизм:** для компонентов, поддерживающих смену тега, используй `PolymorphicProps<TAs, TProps>` из `src/utils/polymorphic.ts` (или discriminated union по `as`, если нужны специфичные пропсы для `next/link` и `a`, как в `Button`).
- **Общие шкалы и интенты:** не дублируй высоты контролов, отступы лейаутов и цвета статусов. Импортируй готовые карты из `src/lib/`:
  - `controlHeightMap`, `controlMinHeightMap`, `controlSquareMap` (`src/lib/control-size.variants.ts`)
  - `textIntentVariants`, `surfaceIntentVariants`, `surfaceIntentMap` (`src/lib/intent.variants.ts`)
  - `layoutVariants`, `layoutGapMap` (`src/lib/layout.variants.ts`)

## 3. Интеграция контролов форм (Field и RHF)

При создании нового контрола ввода (помимо базового компонента):

1. Подключи чтение `useFieldContext()` (`src/components/field/field.context.ts`) и `useFormContext()` (`src/components/form/form.tsx`), чтобы контрол автоматически наследовал `disabled`, `invalid`, `required` и `variant` (`"default" | "dark"`).
2. Экспортируй готовую `<Control>Field` обертку через `withField(...)` в `src/components/field/field-controls.tsx`.
3. Добавь типизированную RHF-обертку `Form<Control>` в `src/rhf/form-<control>.tsx` (используя `getFieldErrors` из `src/rhf/get-field-errors.ts`) и экспортируй её в `src/rhf/index.ts`.
