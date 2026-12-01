# @foxengton/ui-kit

[![npm version](https://img.shields.io/npm/v/@foxengton/ui-kit?color=ef4f07&label=npm)](https://www.npmjs.com/package/@foxengton/ui-kit)
[![Storybook](https://img.shields.io/badge/Storybook-ui--kit.jtonic.ru-ff4785?logo=storybook&logoColor=white)](https://ui-kit.jtonic.ru)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/Foxengton/react-ui-kit/blob/main/LICENSE)

Библиотека переиспользуемых UI-компонентов для React 19 и Next.js 15+, построенная на Tailwind CSS v4, Headless UI и `tailwind-variants` в плотной компоновке (dense layout).

- **Живая документация и песочница (Storybook):** https://ui-kit.jtonic.ru
- **Пакет в npm:** https://www.npmjs.com/package/@foxengton/ui-kit
- **Исходный код:** https://github.com/Foxengton/react-ui-kit

## Особенности

- **Плотный интерфейс (Dense Layout):** оптимизировано для админ-панелей, дашбордов и инструментов с высокой плотностью данных.
- **Умные формы и контексты:** автоматическое наследование состояний `disabled`, `invalid`, `required` и цветовой схемы (`default` / `dark`) внутри `Form` и `Field`.
- **Готовые билдеры:** высокоуровневые обёртки (`InputField`, `DialogBuilder`, `TableBuilder`, `FieldBuilder`) избавляют от рутинной верстки лейблов и ошибок.
- **Интеграция с React Hook Form:** готовые контролы (`FormInput`, `FormCombobox`, `FormListbox` и др.) из отдельной точки входа `@foxengton/ui-kit/rhf`.
- **Tree-shaking из коробки:** каждый компонент импортируется из собственного модуля.
- **Контекст для AI-ассистентов:** в пакет включён файл `PACKAGE_CONTEXT.md` с полным описанием API и соглашений.

---

## Установка

Установите сам пакет и необходимые `peerDependencies`:

```bash
pnpm add @foxengton/ui-kit @headlessui/react @heroicons/react tailwind-variants usehooks-ts
```

_(Опционально, если используете интеграцию с формами)_:

```bash
pnpm add react-hook-form
```

---

## Подключение

### 1. Импорт стилей

Подключите базовые стили и тему пакета в корневом файле вашего приложения (например, `app/layout.tsx` или `main.tsx`):

```tsx
import '@foxengton/ui-kit/styles';
```

### 2. Использование компонентов

Импортируйте компоненты напрямую из соответствующих подмодулей:

```tsx
import { Button } from '@foxengton/ui-kit/button';
import { Container } from '@foxengton/ui-kit/container';
import { SectionHeader } from '@foxengton/ui-kit/section-header';
import { InputField, CheckboxField } from '@foxengton/ui-kit/field';
import { Form } from '@foxengton/ui-kit/form';

export function ExamplePage() {
  return (
    <Container maxWidth="2xl">
      <SectionHeader title="Настройки профиля" subtitle="Управление основными параметрами аккаунта" divider />

      <Form variant="default" className="mt-4 space-y-4">
        <InputField
          label="Имя пользователя"
          placeholder="Введите имя"
          required
          onChangeValue={val => console.log(val)}
        />

        <CheckboxField label="Получать уведомления на почту" />

        <Button type="submit" variant="primary">
          Сохранить
        </Button>
      </Form>
    </Container>
  );
}
```

---

## Примеры работы с билдерами

### Таблица с действиями (`TableBuilder`)

`TableBuilder` автоматически строит шапку из массива `columns`, обрабатывает пустое состояние и предоставляет удобное меню действий для строк:

```tsx
import { TableBuilder, TableRow, TableCell, TableActions, TableActionItem } from '@foxengton/ui-kit/table';
import { Badge } from '@foxengton/ui-kit/badge';

interface User {
  id: string;
  name: string;
  role: string;
  active: boolean;
}

const columns = [
  { id: 'name', title: 'Пользователь' },
  { id: 'role', title: 'Роль' },
  { id: 'status', title: 'Статус', align: 'center' as const },
  { id: 'actions', title: '', align: 'end' as const },
];

export function UsersTable({ users }: { users: User[] }) {
  return (
    <TableBuilder data={users} columns={columns} emptyState="Пользователи не найдены" stickyHeader>
      {user => (
        <TableRow key={user.id}>
          <TableCell>{user.name}</TableCell>
          <TableCell>{user.role}</TableCell>
          <TableCell align="center" justify="center">
            <Badge intent={user.active ? 'success' : 'muted'}>{user.active ? 'Активен' : 'Отключен'}</Badge>
          </TableCell>
          <TableCell align="end">
            <TableActions>
              <TableActionItem onClick={() => console.log('Edit', user.id)}>Редактировать</TableActionItem>
              <TableActionItem intent="danger" onClick={() => console.log('Delete', user.id)}>
                Удалить
              </TableActionItem>
            </TableActions>
          </TableCell>
        </TableRow>
      )}
    </TableBuilder>
  );
}
```

### Модальное окно (`DialogBuilder`)

`DialogBuilder` избавляет от ручной композиции шапки, контента и футера:

```tsx
import { useState } from 'react';
import { DialogBuilder } from '@foxengton/ui-kit/dialog';
import { Button } from '@foxengton/ui-kit/button';
import { Text } from '@foxengton/ui-kit/text';

export function DeleteConfirmDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Удалить запись
      </Button>

      <DialogBuilder
        isOpen={open}
        onClose={() => setOpen(false)}
        size="sm"
        header="Подтверждение удаления"
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setOpen(false);
              }}
            >
              Удалить
            </Button>
          </>
        }
      >
        <Text>Вы уверены, что хотите удалить этот элемент? Действие необратимо.</Text>
      </DialogBuilder>
    </>
  );
}
```

---

## Интеграция с React Hook Form

Для работы с `react-hook-form` используйте компоненты из `@foxengton/ui-kit/rhf`:

```tsx
import { useForm, FormProvider } from 'react-hook-form';
import { Form } from '@foxengton/ui-kit/form';
import { FormInput, FormCombobox } from '@foxengton/ui-kit/rhf';
import { Button } from '@foxengton/ui-kit/button';

export function ProfileForm() {
  const methods = useForm({
    defaultValues: { username: '', role: 'user' },
  });

  return (
    <FormProvider {...methods}>
      <Form onSubmit={methods.handleSubmit(data => console.log(data))}>
        <FormInput name="username" label="Логин" required />
        <FormCombobox name="role" label="Роль" options={['admin', 'user', 'editor']} />
        <Button type="submit">Отправить</Button>
      </Form>
    </FormProvider>
  );
}
```

---

## Состав библиотеки

| Модуль                  | Основные компоненты                                                                                                                                                              |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`/accordion`**        | `Accordion`, `AccordionHeader`, `AccordionButton`, `AccordionTitle`, `AccordionContent`                                                                                          |
| **`/alert`**            | `Alert`                                                                                                                                                                          |
| **`/badge`**            | `Badge`                                                                                                                                                                          |
| **`/button`**           | `Button`, `ButtonGroup`                                                                                                                                                          |
| **`/card`**             | `Card`, `CardImage`, `CardBody`, `CardParagraph`, `CardFooter`                                                                                                                   |
| **`/checkbox`**         | `Checkbox`                                                                                                                                                                       |
| **`/combobox`**         | `Combobox`, `ComboboxOption`                                                                                                                                                     |
| **`/container`**        | `Container`                                                                                                                                                                      |
| **`/counter`**          | `Counter`                                                                                                                                                                        |
| **`/dialog`**           | `Dialog`, `DialogBuilder`, `DialogHeader`, `DialogContent`, `DialogActions`                                                                                                      |
| **`/divider`**          | `Divider`                                                                                                                                                                        |
| **`/drawer`**           | `Drawer`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`                                                                                                                           |
| **`/field`**            | `Field`, `FieldBuilder`, `InputField`, `InputNumberField`, `TextareaField`, `ComboboxField`, `ListboxField`, `CheckboxField`, `SwitchField`, `CounterField`, `FileDropzoneField` |
| **`/file-dropzone`**    | `FileDropzone`                                                                                                                                                                   |
| **`/flex`**             | `Flex`                                                                                                                                                                           |
| **`/form`**             | `Form`                                                                                                                                                                           |
| **`/grid`**             | `Grid`, `GridItem`                                                                                                                                                               |
| **`/icon`**             | `Icon`, `AddIcon`, `EditIcon`, `RemoveIcon`, `SearchIcon`                                                                                                                        |
| **`/icon-button`**      | `IconButton`, `AddIconButton`, `EditIconButton`, `RemoveIconButton`                                                                                                              |
| **`/input`**            | `Input`, `InputNumber`                                                                                                                                                           |
| **`/joiner`**           | `Joiner`                                                                                                                                                                         |
| **`/listbox`**          | `Listbox`, `ListboxOption`                                                                                                                                                       |
| **`/menu`**             | `Menu`, `MenuTrigger`, `MenuList`, `MenuSection`, `MenuItem`, `MenuLabel`, `MenuDivider`                                                                                         |
| **`/no-ssr`**           | `NoSSR`                                                                                                                                                                          |
| **`/pagination`**       | `Pagination`                                                                                                                                                                     |
| **`/radio-group`**      | `RadioGroup`, `RadioOption`, `Radio`                                                                                                                                             |
| **`/reorder-controls`** | `ReorderControls`, `moveArrayItem`                                                                                                                                               |
| **`/rhf`**              | `FormInput`, `FormInputNumber`, `FormTextarea`, `FormCombobox`, `FormListbox`, `FormCheckbox`, `FormDropzone`                                                                    |
| **`/section-header`**   | `SectionHeader`                                                                                                                                                                  |
| **`/sidebar`**          | `Sidebar`, `SidebarHeader`, `SidebarBody`, `SidebarFooter`, `SidebarGroup`, `SidebarItem`                                                                                        |
| **`/skeleton`**         | `Skeleton`, `SkeletonText`, `SkeletonTableRows`                                                                                                                                  |
| **`/spinner`**          | `Spinner`, `LoadingOverlay`                                                                                                                                                      |
| **`/switch`**           | `Switch`                                                                                                                                                                         |
| **`/table`**            | `Table`, `TableBuilder`, `TableHead`, `TableBody`, `TableRow`, `TableCell`, `TableActions`, `TableActionItem`                                                                    |
| **`/tabs`**             | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                                                                 |
| **`/text`**             | `Text`                                                                                                                                                                           |
| **`/textarea`**         | `Textarea`                                                                                                                                                                       |
| **`/tooltip`**          | `Tooltip`                                                                                                                                                                        |
| **`/utils`**            | `AllowedComponents`, `PropsOf`, `TailwindColorVariant`                                                                                                                           |

---

## Темизация и семантические токены

Кит использует семантические токены Tailwind CSS v4. Вы можете переключать светлую и тёмную тему локально на уровне контейнера:

```tsx
<Container theme="dark">{/* Весь контент внутри переключится на тёмную тему */}</Container>
```

При кастомизации обёрток через `className` используйте встроенные семантические классы вместо стандартных палитр Tailwind:

- **Текст:** `text-theme-primary`, `text-theme-muted`, `text-theme-accent`, `text-theme-on-accent`, `text-intent-*` (`danger`, `warning`, `success`, `info`)
- **Фон:** `bg-theme-sunken`, `bg-theme-base`, `bg-theme-raised`, `bg-theme-accent`, `bg-shade-hover`, `bg-shade-active`, `bg-intent-*`
- **Границы:** `border-theme-base`, `border-theme-accent`, `border-intent-*`

---

## Документация для AI-ассистентов

Вместе с пакетом поставляется файл `node_modules/@foxengton/ui-kit/PACKAGE_CONTEXT.md`. Вы можете подключить его в правила вашего AI-редактора (Cursor, Windsurf, Cline и др.), чтобы нейросеть знала актуальные пропсы, билдеры и соглашения библиотеки.
