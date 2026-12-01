import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Text } from '../text';

import { Accordion, AccordionButton, AccordionContent, AccordionHeader, AccordionTitle } from './accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Data Display/Accordion',
  component: Accordion,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    defaultOpen: { control: 'boolean' },
    open: { control: false },
    onOpenChange: { control: false },
    children: { control: false },
  },
  args: {
    variant: 'default',
    defaultOpen: true,
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Accordion {...args}>
      <AccordionHeader>
        <AccordionTitle>Детализация расчёта стоимости производства</AccordionTitle>
        <AccordionButton />
      </AccordionHeader>
      <AccordionContent>Здесь отображается подробная разбивка по материалам, налогам станции и стоимости установки чертежа.</AccordionContent>
    </Accordion>
  ),
};

// 2. Витрина: Варианты поверхностей, кастомные шапки с бейджами и групповое управление
export const Showcase: Story = {
  render: () => {
    const [allOpen, setAllOpen] = useState(false);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Варианты (default vs dark) и кастомные заголовки */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Варианты поверхностей (default / dark) и кастомные заголовки
          </Text>

          <Flex direction="col">
            <Accordion variant="default" defaultOpen>
              <AccordionHeader>
                <AccordionTitle>
                  <Flex align="center" justify="center">
                    <Icon icon="FunnelIcon" size="sm" intent="accent" />
                    <span>Фильтры рыночных ордеров</span>
                    <Badge size="sm" intent="accent">
                      3 активных
                    </Badge>
                  </Flex>
                </AccordionTitle>
                <AccordionButton />
              </AccordionHeader>
              <AccordionContent>Регион: The Forge • Минимальный объём: 10 000 ед. • Только ордера на продажу.</AccordionContent>
            </Accordion>

            <Accordion variant="dark">
              <AccordionHeader>
                <AccordionTitle>Углублённый вариант (variant: dark)</AccordionTitle>
                <AccordionButton />
              </AccordionHeader>
              <AccordionContent>Удобно использовать внутри светлых карточек (Card) для визуального разделения вложенных секций.</AccordionContent>
            </Accordion>
          </Flex>
        </Card>

        {/* Блок 2: Управляемый режим (Развернуть / Свернуть все секции) */}
        <Card>
          <Flex align="center" justify="between">
            <Text variant="caption" intent="muted" className="font-semibold uppercase">
              Управляемый режим (open + onOpenChange)
            </Text>

            <Button variant="secondary" size="sm" onClick={() => setAllOpen(prev => !prev)}>
              {allOpen ? 'Свернуть всё' : 'Развернуть всё'}
            </Button>
          </Flex>

          <Flex direction="col">
            <Accordion open={allOpen} onOpenChange={setAllOpen}>
              <AccordionHeader>
                <AccordionTitle>Секция 1: Входные материалы</AccordionTitle>
                <AccordionButton />
              </AccordionHeader>
              <AccordionContent>Tritanium, Pyerite, Mexallon, Isogen.</AccordionContent>
            </Accordion>

            <Accordion open={allOpen} onOpenChange={setAllOpen}>
              <AccordionHeader>
                <AccordionTitle>Секция 2: Дополнительные компоненты</AccordionTitle>
                <AccordionButton />
              </AccordionHeader>
              <AccordionContent>Construction Blocks, Guidance Systems.</AccordionContent>
            </Accordion>
          </Flex>
        </Card>
      </Flex>
    );
  },
};
