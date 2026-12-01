import type { Meta, StoryObj } from '@storybook/react-vite';
import { cn } from 'tailwind-variants';

import { Button } from '../button';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { EditIcon, Icon, RemoveIcon } from '../icon';
import { Text } from '../text';

import { Card, CardBody, CardFooter, CardImage, CardParagraph } from './card';
import type { CardVariants } from './card.variants';

const VARIANTS: NonNullable<CardVariants['variant']>[] = ['default', 'dark'];
const INTENTS: NonNullable<CardVariants['intent']>[] = ['info', 'success', 'warning', 'danger'];

// Встроенная компактная заглушка для проверки CardImage без внешних ссылок
const MOCK_COVER = 'https://placehold.co/600x400/2f2e3d/fe6b11?text=SECTOR+J105432+-+SCAN+PREVIEW&font=roboto';

const meta: Meta<typeof Card> = {
  title: 'Layout/Card',
  component: Card,
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    intent: { control: 'select', options: [undefined, ...INTENTS] },
    children: { control: false },
  },
  args: {
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

// 1. Интерактивная песочница
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <div className={cn(args.variant == 'dark' && 'bg-theme-base rounded-sm border p-4')}>
      <Card {...args}>
        <CardImage src={MOCK_COVER} alt="Превью сектора" />
        <CardBody>
          <Text variant="h4">Аномалия класса C3</Text>
          <CardParagraph label="Система">
            <Text as="span" variant="label" mono intent="accent">
              J105432
            </Text>
          </CardParagraph>
          <CardParagraph label="Оценка лута">
            <Text as="span" variant="label" mono>
              48 500 000 ISK
            </Text>
          </CardParagraph>
          <CardParagraph label="Статус">Активна (осталось 4 ч.)</CardParagraph>
        </CardBody>
        <CardFooter>
          <Button variant="ghost" size="sm" startIcon={<RemoveIcon />}>
            Удалить
          </Button>
          <Button variant="secondary" size="sm" startIcon={<EditIcon />}>
            Открыть
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

// 2. Витрина вариантов (Default vs Dark), карточек с фото и цветовых интентов
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Варианты поверхностей и карточка с изображением */}
      <Card>
        <Text variant="caption" className="font-semibold uppercase">
          Варианты поверхностей и структура (CardImage / CardBody / CardFooter)
        </Text>

        <Grid cols={1}>
          <Card variant="default">
            <CardBody>
              <Text variant="h5">Variant: default</Text>
              <Text variant="caption">Базовая карточка на фоне bg-theme-base для списков и журналов.</Text>
              <CardParagraph label="Записей">142</CardParagraph>
            </CardBody>
            <CardFooter>
              <Button variant="secondary" size="sm">
                Подробнее
              </Button>
            </CardFooter>
          </Card>

          <Card variant="dark">
            <CardBody>
              <Text variant="h5">Variant: dark</Text>
              <Text variant="caption">Углублённая карточка (bg-theme-sunken) для вложенных блоков.</Text>
              <CardParagraph label="Баланс">
                <Text as="span" variant="label" mono intent="success">
                  +12.4M ISK
                </Text>
              </CardParagraph>
            </CardBody>
            <CardFooter>
              <Button variant="primary" size="sm" endIcon={<Icon icon="ArrowRightIcon" />}>
                Перейти
              </Button>
            </CardFooter>
          </Card>

          <Card variant="default">
            <CardImage src={MOCK_COVER} alt="Снимок локации" />
            <CardBody>
              <Text variant="h5">С изображением</Text>
              <CardParagraph label="Тип">Червоточина</CardParagraph>
            </CardBody>
          </Card>
        </Grid>
      </Card>

      {/* Блок 2: Цветовые статусы (Intent) */}
      <Card>
        <Text variant="caption" className="font-semibold uppercase">
          Цветовые статусы карточки (Intent)
        </Text>

        <Grid cols={{ base: 1, sm: 2 }}>
          {INTENTS.map(intent => (
            <>
              <Card key={intent} intent={intent}>
                <CardBody>
                  <Text variant="h5" intent={intent}>
                    Intent: {intent}
                  </Text>
                  <Text variant="caption">Подсветка карточки системным статусом.</Text>
                </CardBody>
              </Card>
              <Card key={intent} intent={intent} variant="dark">
                <CardBody>
                  <Text variant="h5" intent={intent}>
                    Intent: {intent}
                  </Text>
                  <Text variant="caption">Подсветка карточки системным статусом.</Text>
                </CardBody>
              </Card>
            </>
          ))}
        </Grid>
      </Card>
    </Flex>
  ),
};
