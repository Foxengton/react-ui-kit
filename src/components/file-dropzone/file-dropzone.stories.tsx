import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import { Card } from '../card';
import { FileDropzoneField } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { FileDropzone } from './file-dropzone';

const meta: Meta<typeof FileDropzone> = {
  title: 'Forms/FileDropzone',
  component: FileDropzone,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    title: { control: 'text' },
    description: { control: 'text' },
    accept: { control: 'text' },
    fileName: { control: 'text' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    icon: { control: false },
    onFileSelect: { control: false },
  },
  args: {
    variant: 'dark',
    title: 'Выберите CSV-файл прайс-листа или перетащите сюда',
    description: 'Существующие артикулы обновят цену и остаток, новые — добавятся',
    accept: '.csv,.txt',
    disabled: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<typeof FileDropzone>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Варианты поверхностей, интерактивный выбор файла, состояния и интеграция с Field
export const Showcase: Story = {
  render: () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Интерактивный выбор / Drag & Drop и варианты поверхностей */}
        <Card>
          <Flex align="center" justify="between" className="mb-2">
            <Text variant="caption" intent="muted" className="font-semibold uppercase">
              Интерактивный выбор файла и варианты поверхностей (default vs dark)
            </Text>

            {selectedFile && (
              <Button size="sm" variant="ghost" onClick={() => setSelectedFile(null)}>
                Сбросить файл
              </Button>
            )}
          </Flex>

          <Grid cols={2}>
            <FileDropzone
              variant="default"
              accept=".csv,.txt"
              fileName={selectedFile?.name}
              title="Выберите CSV-файл (variant: default)"
              description="Поддерживается перетаскивание файла мышью"
              onFileSelect={setSelectedFile}
            />

            <FileDropzone
              variant="dark"
              accept=".pdf,.doc,.docx"
              icon="DocumentTextIcon"
              title="Карточка предприятия (variant: dark)"
              description="Форматы PDF, DOC или DOCX до 10 МБ"
            />
          </Grid>
        </Card>

        {/* Блок 2: Состояния ошибки, выбранного файла и блокировки */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Состояния (Выбранный файл / Invalid / Disabled)
          </Text>

          <Grid cols={3}>
            <FileDropzone fileName="price-list-2026-11.csv" description="Нажмите, чтобы заменить файл" />

            <FileDropzone invalid title="Ошибка загрузки файла" description="Неверный формат колонок в CSV-файле" />

            <FileDropzone disabled title="Загрузка недоступна" description="У вас нет прав на изменение каталога" />
          </Grid>
        </Card>

        {/* Блок 3: Интеграция с обёрткой FileDropzoneField */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Использование внутри Field (FileDropzoneField)
          </Text>

          <Grid cols={2}>
            <FileDropzoneField
              label="Прайс-лист поставщика"
              description="Обязательный файл для первичного наполнения каталога"
              required
              accept=".csv"
            />

            <FileDropzoneField
              label="Скан договора"
              required
              errors={['Файл не выбран', 'Прикрепите подписанный документ в формате PDF']}
              accept=".pdf"
            />
          </Grid>
        </Card>
      </Flex>
    );
  },
};
