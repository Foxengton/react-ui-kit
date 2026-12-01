import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import { Card } from '../card';
import { InputField, TextareaField } from '../field';
import { Flex } from '../flex';
import { Text } from '../text';

import { Drawer, DrawerBody, DrawerFooter, DrawerHeader } from './drawer';
import type { DrawerVariants } from './drawer.variants';

const ANCHORS: NonNullable<DrawerVariants['anchor']>[] = ['right', 'left', 'top', 'bottom'];
const SIZES: NonNullable<DrawerVariants['size']>[] = ['sm', 'md', 'lg', 'xl', 'full'];

const meta: Meta<typeof Drawer> = {
  title: 'Overlays/Drawer',
  component: Drawer,
  argTypes: {
    anchor: { control: 'inline-radio', options: ANCHORS },
    size: { control: 'select', options: SIZES },
    open: { control: false },
    onClose: { control: false },
    children: { control: false },
  },
  args: {
    anchor: 'right',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>
          Открыть Drawer ({args.anchor} / {args.size})
        </Button>

        <Drawer {...args} open={open} onClose={() => setOpen(false)}>
          <DrawerHeader title="Редактирование записи" />
          <DrawerBody>
            <Flex direction="col" gap={2}>
              <InputField label="Наименование" required defaultValue="Tritanium" />
              <TextareaField label="Заметка" rows={4} placeholder="Дополнительные параметры..." />
            </Flex>
          </DrawerBody>
          <DrawerFooter>
            <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
              Сохранить
            </Button>
          </DrawerFooter>
        </Drawer>
      </>
    );
  },
};

// 2. Витрина: Все направления (anchor), размеры и внутренний скролл
export const Showcase: Story = {
  render: () => {
    const [activeAnchor, setActiveAnchor] = useState<NonNullable<DrawerVariants['anchor']> | null>(null);
    const [scrollOpen, setScrollOpen] = useState(false);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Направления выезда (right / left / top / bottom) */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Стороны появления (anchor: right / left / top / bottom)
          </Text>

          <Flex align="center" justify="center" wrap>
            {ANCHORS.map(anchor => (
              <Button key={anchor} variant="secondary" size="sm" onClick={() => setActiveAnchor(anchor)}>
                Anchor: {anchor}
              </Button>
            ))}
          </Flex>
        </Card>

        {/* Блок 2: Проверка длинного скролла внутри DrawerBody */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Длинный контент со скроллом (DrawerBody)
          </Text>

          <Button size="sm" onClick={() => setScrollOpen(true)}>
            Открыть панель со скроллом
          </Button>
        </Card>

        {activeAnchor && (
          <Drawer anchor={activeAnchor} size="sm" open={Boolean(activeAnchor)} onClose={() => setActiveAnchor(null)}>
            <DrawerHeader title={`Панель (${activeAnchor})`} />
            <DrawerBody>
              <Text>
                Панель плавно выезжает со стороны <strong>{activeAnchor}</strong>. Закрывается по клику на фон, по клавише Escape или по крестику в
                шапке.
              </Text>
            </DrawerBody>
            <DrawerFooter>
              <Button variant="secondary" size="sm" onClick={() => setActiveAnchor(null)}>
                Закрыть
              </Button>
            </DrawerFooter>
          </Drawer>
        )}

        <Drawer anchor="right" size="md" open={scrollOpen} onClose={() => setScrollOpen(false)}>
          <DrawerHeader title="Журнал событий (прокрутка)" />
          <DrawerBody>
            <Flex direction="col">
              {Array.from({ length: 25 }, (_, i) => (
                <div key={i} className="bg-theme-base rounded-sm border p-2">
                  <Text variant="caption" mono>
                    Запись журнала #{i + 1}
                  </Text>
                  <Text variant="caption">Проверка плавной прокрутки с зафиксированными шапкой и подвалом.</Text>
                </div>
              ))}
            </Flex>
          </DrawerBody>
          <DrawerFooter>
            <Button variant="primary" size="sm" onClick={() => setScrollOpen(false)}>
              Готово
            </Button>
          </DrawerFooter>
        </Drawer>
      </Flex>
    );
  },
};
