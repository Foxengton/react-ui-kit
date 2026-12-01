import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { createPortal } from 'react-dom';

import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { LoadingOverlay, Spinner, type SpinnerVariant } from './spinner';
import type { SpinnerVariants } from './spinner.variants';

const VARIANTS: SpinnerVariant[] = ['fox', 'cat', 'ring'];
const SIZES: NonNullable<SpinnerVariants['size']>[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta: Meta<typeof Spinner> = {
  title: 'Feedback/Spinner',
  component: Spinner,
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'select', options: SIZES },
    label: { control: 'text' },
  },
  args: {
    variant: 'cat',
    size: 'lg',
    label: 'Загрузка...',
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина вариантов, размеров и сценариев использования
export const Showcase: Story = {
  render: () => {
    const [showFullscreen, setShowFullscreen] = useState(false);

    const triggerFullscreenPreview = () => {
      setShowFullscreen(true);
      setTimeout(() => setShowFullscreen(false), 3000);
    };

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Сравнение вариантов (cat vs ring) и размеров */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Варианты и шкала размеров (xs → xl)
          </Text>

          <Flex direction="col" gap={4}>
            {VARIANTS.map(variant => (
              <Flex key={variant} direction="col">
                <Text variant="caption" mono>
                  variant: &quot;{variant}&quot;
                </Text>
                <Flex align="end-start" gap={4} wrap>
                  {SIZES.map(size => (
                    <Flex key={size} direction="col" align="center" gap={1}>
                      <Spinner variant={variant} size={size} />
                      <Text variant="caption" mono>
                        {size}
                      </Text>
                    </Flex>
                  ))}
                </Flex>
              </Flex>
            ))}
          </Flex>
        </Card>

        {/* Блок 2: Интеграция в кнопки и оверлеи */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Практические сценарии (кнопки и LoadingOverlay)
          </Text>

          <Flex align="center" wrap>
            <Button disabled startIcon={<Spinner variant="ring" size="xs" />}>
              Сохранение...
            </Button>

            <Button variant="secondary" size="sm" onClick={triggerFullscreenPreview}>
              Проверить Fullscreen (3 сек)
            </Button>
          </Flex>

          {/* Контейнерная заглушка для карточек, таблиц и Drawer */}
          <LoadingOverlay mode="contained" message="Синхронизация данных сектора..." className="border" />
        </Card>

        {/* Безопасный предпросмотр полноэкранного режима */}
        {showFullscreen &&
          typeof document !== 'undefined' &&
          createPortal(<LoadingOverlay mode="fullscreen" message="Загрузка приложения..." />, document.body)}
      </Flex>
    );
  },
};
