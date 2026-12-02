## Важные соглашения и поведение (для AI)

### 1. Общие правила и пропсы

- **Нативные HTML-атрибуты:** в сигнатурах ниже опущены стандартные DOM-атрибуты (`id`, `onClick`, `onBlur`, `type`, `placeholder`, `aria-*`, `data-*`, `disabled` и т.д.), но все компоненты пробрасывают их на целевой элемент (`...props`).
- **Полиморфизм (`as`):** компоненты с пропом `as` (`Button`, `Flex`, `Grid`, `Container`, `Text`, `TabsContent`) принимают пропсы переданного тега или компонента (например, `href` при `as="a"`).
- **Стилизация и плотность:** кит построен на `tailwind-variants` в плотной компоновке (dense layout). Для точечных отступов и размеров передавай `className`; сами функции `*Styles` можно вызывать напрямую только для стилизации кастомных оберток.
- **Дефолтные значения:** значение после `=` в описании пропса (например, `variant?: "default" | "dark" = 'default'`) указывает его значение по умолчанию — передавать его явно не нужно, если требуется стандартное поведение.
- **Лейауты (`Flex`, `Grid`) и отступы:**
  - Выравнивание задаётся двумя независимыми пропами по осям CSS: `align` (`"start" | "center" | "end" | "stretch" | "baseline"`, соответствует `align-items`) и `justify` (`"start" | "center" | "end" | "between" | "around" | "evenly"`, соответствует `justify-content`).
  - Шкала отступов `gap` ограничена значениями `0 | 1 | 2 | 4 | 6` (по умолчанию в лейаутах используется `2` = `8px`). Для редких нестандартных отступов передавай Tailwind-класс через `className`.
- **Контейнеры и заголовки:**
  - Базовая максимальная ширина страницы в `Container` — `2xl`.
  - В `SectionHeader` и общих лейаутах **не используй `variant="h1"` по умолчанию** (`h1` задается явно только для главного заголовка конкретной страницы).

### 2. Билдеры и готовые `*Field`-обёртки (предпочтительный способ сборки)

- **`*Field` обёртки (`InputField`, `InputNumberField`, `TextareaField`, `CheckboxField`, `SwitchField`, `ListboxField`, `ComboboxField`):** предпочитай их вместо ручной связки `<FieldBuilder><Control /></FieldBuilder>`. Они объединяют пропсы `FieldBuilder` и базового контрола, автоматически дописывают `*` в `placeholder` при `required` без `label`, а для `CheckboxField` и `SwitchField` по умолчанию ставят `layout="checkbox"`. Все `*Field`-обёртки (через `withField`) принимают `ref` (React 19: обычный проп, без `forwardRef`) и пробрасывают его в базовый контрол — это позволяет вызывать `ref.current?.focus()` / `scrollIntoView()` (например, при интеграции с `react-hook-form` через `setFocus`); контролы, не поддерживающие `ref` (`CounterField`, `FileDropzoneField`), значение игнорируют.
- **`FieldBuilder`:** используй для нестандартных контролов вместо ручной связки `Field` + `Label` + `ErrorMessage`. При передаче массива `errors` билдер **сам** пробрасывает состояние `invalid` в контекст вложенного контрола и рендерит список ошибок — дублировать `invalid` на контролах не нужно. Раскладка поля задаётся пропом `layout` (`"default" | "inline" | "checkbox"`).
- **`DialogBuilder`:** используй для стандартных модалок вместо ручной композиции `Dialog` + `DialogHeader` + `DialogContent` + `DialogActions` — достаточно передать `header`, `children` и `actions`.
- **`TableBuilder`:** предпочитай его для таблиц; он сам строит шапку из `columns`, пробрасывает `variant`/`stickyHeader` и отображает `emptyState` при пустом массиве `data`.
- **`ConfirmDialog`:** готовый пресет поверх `DialogBuilder` для подтверждения действий (удаление, сброс, бан). Принимает `header`, `children` (текст или JSX), `onConfirm`, `confirmText`, `cancelText`, `intent` (`"danger" | "warning" | "primary"`, по умолчанию `"danger"`) и `loading`.

### 3. Контексты и особенности контролов

- **`Form` и `Field` (Контексты):** все контролы внутри `Form` или `Field` автоматически наследуют `disabled`, `invalid`, `required` и цветовой `variant` (`"default" | "dark"`) из контекста — достаточно задать `variant="dark"` на корневом `<Form>`, чтобы не дублировать его на каждом вложенном поле.
- **`Input` / `InputNumber` / `Textarea`:** помимо стандартного `onChange` поддерживают удобный коллбэк `onChangeValue` (возвращает сразу `string` или `number`).
- **`Checkbox` и `Switch`:** коллбэк `onChange` возвращает сразу `boolean` (а не `ChangeEvent`).
- **`Combobox`:** параметр `query` в коллбэке `filter={(option, query) => ...}` **уже приведен к нижнему регистру** (`toLowerCase()`) внутри компонента.
- **`FormCombobox` / `FormListbox` (RHF-обёртки):** поддерживают `multiple`. При одиночном выборе в форму пишется одно значение, при `multiple` — массив; если задан `valueKey`, в форму сохраняются значения этого ключа выбранных опций, иначе — сами объекты опций. Пропсы `value`/`onChange` управляются `react-hook-form` и намеренно исключены из типа.
- **`Icon` / `IconButton` / `SidebarItem`:** принимают строковые имена иконок из **Heroicons v2** (`IconName`); для частых действий есть готовые пресеты (`AddIconButton`, `EditIconButton`, `RemoveIconButton`).
- **`Progress`:** принимает `value` (автоматически ограничивается в пределах `0..max`, по умолчанию `max = 100`), опциональные `label`, `showValue`, `formatValue` и цветовой `intent` (`"accent" | "success" | "warning" | "danger" | "info"`).

### 4. Встроенные защитные классы и композиция

- **Защита от распирания (`min-w-0`):** лейаут-компоненты (`Flex`, `Grid`, `GridItem`, `CardBody`) уже содержат `min-w-0` в базовых стилях — добавлять этот класс вручную для защиты от переполнения или работы `truncate` не нужно.
- **Кнопки в рядах и формах:** `Button`, `IconButton` и их пресеты по умолчанию имеют `shrink-0` и `type="button"` (безопасны внутри `<Form>`; для отправки формы явно передавай `type="submit"`).
- **Неактивные кнопки-ссылки (`Button as="a"` / `as="link"`):** нативный `<a>` не поддерживает `disabled`, поэтому при `disabled` / `loading` / унаследованном `Form.disabled` кнопка, помимо `aria-disabled`, `pointer-events-none` и `tabIndex={-1}`, перехватывает `onClick` (`preventDefault` + `stopPropagation`) — переход по `href` и пользовательский `onClick` не выполняются (защита от программных/клавиатурных кликов и переопределения `pointer-events` через `className`).
- **`ButtonGroup`:** автоматически передает `size` и `variant` во вложенные `Button` и `IconButton` через `ButtonGroupContext`.
- **`Menu`:** компонент `MenuLabel` **обязан находиться строго внутри `MenuSection`** — использование `MenuLabel` напрямую внутри `MenuList` вызывает runtime-ошибку Headless UI.
- **`Accordion`:** принимает все стандартные пропсы `div` (включая `className`). Дополнительные кнопки и бейджи размещай в `AccordionHeader` на одном уровне с `AccordionButton`, а не внутрь самой кнопки.
- **`Badge`:** цветовая схема задаётся только семантическим `intent` (`"none" | "muted" | "accent" | "info" | "success" | "warning" | "danger"`). Сырые палитры Tailwind и prop `color` (вместе с типом `TailwindColorVariant`) удалены из публичного API.

### 5. Семантические токены темы (Tailwind v4 `@theme inline`)

При точечной стилизации кастомных обёрток запрещено использовать сырые палитры (`zinc-*`, `slate-*`, `gray-*`, `sky-*`, `amber-*`). В проекте включена строго целевая генерация утилит — используй только существующие токены в их области применения:

- **Только текст (`text-*`):**
  - Тема: `text-theme-primary`, `text-theme-muted`, `text-theme-accent`, `text-theme-on-accent`
  - Статусы: `text-intent-danger`, `text-intent-warning`, `text-intent-success`, `text-intent-info`
- **Только фон (`bg-*`):**
  - Поверхности: `bg-theme-sunken`, `bg-theme-base`, `bg-theme-raised`
  - Акценты и состояния: `bg-theme-accent`, `bg-theme-accent-hover`, `bg-theme-on-accent`, `bg-shade-hover`, `bg-shade-active`
  - Статусы: `bg-intent-danger`, `bg-intent-warning`, `bg-intent-success`, `bg-intent-info`
- **Только границы (`border-*`):**
  - Тема: `border-theme-base`, `border-theme-accent`
  - Статусы: `border-intent-danger`, `border-intent-warning`, `border-intent-success`, `border-intent-info`
- **Только обводка фокуса (`outline-*`):** `outline-theme-accent` — используй в `focus-visible:outline-*` для индикации клавиатурного фокуса (WCAG 2.1 Focus Visible)
- **Индикация клавиатурного фокуса:** все интерактивные элементы имеют фокус-ринг `outline-theme-accent` (2px, offset 2px) на `focus-visible`. Составные контролы (`Input`, `Combobox`, `FileDropzone`) показывают ринг через `focus-within` на обёртке, а активные пункты списков (`Listbox`/`Combobox`-опции, `Menu`) — через `data-focus` (с внутренним `-outline-offset-2`)
