import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { Menu, MenuDivider, MenuItem, MenuLabel, MenuList, MenuSection, MenuTrigger } from './menu';

const meta: Meta<typeof Menu> = {
  title: 'Navigation/Menu',
  component: Menu,
  argTypes: {
    dense: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    dense: true,
  },
};

export default meta;
type Story = StoryObj<typeof Menu>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Menu {...args}>
      <MenuTrigger as={Button} variant="secondary" size="sm">
        Действия с ордером
      </MenuTrigger>

      <MenuList anchor="bottom start">
        <MenuItem icon="PencilIcon" shortcut="⌘E">
          Редактировать
        </MenuItem>
        <MenuItem icon="DocumentDuplicateIcon" shortcut="⌘D">
          Дублировать
        </MenuItem>
        <MenuDivider />
        <MenuItem icon="TrashIcon" intent="danger" shortcut="⌫">
          Отменить ордер
        </MenuItem>
      </MenuList>
    </Menu>
  ),
};

// 2. Витрина: Контекстное меню для таблиц (IconButton), секции, горячие клавиши и режимы плотности
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Контекстные меню (dense: true vs false, секции и опасные действия)
        </Text>

        <Flex align="center" gap={4} wrap>
          {/* Вариант 1: Компактное меню для строк таблицы (IconButton) */}
          <Flex align="center" className="bg-theme-raised rounded-sm border px-2.5 py-1.5">
            <Text variant="caption" mono>
              Tritanium • 250 000 ед.
            </Text>
            <Menu dense>
              <MenuTrigger as={IconButton} icon="EllipsisVerticalIcon" size="sm" title="Действия" />

              <MenuList anchor="bottom end">
                <MenuSection>
                  <MenuLabel>Управление</MenuLabel>
                  <MenuItem icon="ArrowPathIcon" shortcut="R">
                    Обновить цену
                  </MenuItem>
                  <MenuItem icon="PencilIcon" shortcut="E">
                    Изменить объём
                  </MenuItem>
                  <MenuItem icon="ArrowTopRightOnSquareIcon" href="#market">
                    Открыть в маркете
                  </MenuItem>
                </MenuSection>

                <MenuDivider />

                <MenuItem icon="ArchiveBoxIcon" disabled>
                  Архивировать (недоступно)
                </MenuItem>
                <MenuItem icon="TrashIcon" intent="danger" shortcut="Del">
                  Удалить ордер
                </MenuItem>
              </MenuList>
            </Menu>
          </Flex>

          {/* Вариант 2: Стандартная плотность (dense: false) */}
          <Menu dense={false}>
            <MenuTrigger as={Button} variant="secondary" size="sm">
              Меню (dense: false)
            </MenuTrigger>

            <MenuList anchor="bottom start">
              <MenuItem icon="UserIcon">Профиль пилота</MenuItem>
              <MenuItem icon="Cog6ToothIcon">Настройки расчётов</MenuItem>
              <MenuDivider />
              <MenuItem icon="ArrowRightStartOnRectangleIcon" intent="danger">
                Выйти
              </MenuItem>
            </MenuList>
          </Menu>
        </Flex>
      </Card>
    </Flex>
  ),
};
