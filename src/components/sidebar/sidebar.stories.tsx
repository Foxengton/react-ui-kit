import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { Divider } from '../divider';
import { Flex } from '../flex';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { Sidebar, SidebarBody, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem } from './sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  argTypes: {
    collapsed: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    collapsed: false,
  },
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <div className="h-96 overflow-hidden rounded-sm border">
      <Sidebar {...args}>
        <SidebarHeader>
          {!args.collapsed && (
            <Text variant="h5" intent="accent" truncate>
              SANDBOX HUB
            </Text>
          )}
          <IconButton icon={args.collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'} size="sm" />
        </SidebarHeader>

        <SidebarBody>
          <SidebarGroup>
            <SidebarItem href="#home" icon="HomeIcon" active>
              Главная
            </SidebarItem>
          </SidebarGroup>

          <Divider tone="subtle" />

          <SidebarGroup label="Основные проекты">
            <SidebarItem href="#lp" icon="CalculatorIcon">
              LP Calculator
            </SidebarItem>
            <SidebarItem href="#market" icon="ChartBarIcon">
              Stalzone Market
            </SidebarItem>
          </SidebarGroup>
        </SidebarBody>
      </Sidebar>
    </div>
  ),
};

// 2. Витрина: Интерактивный режим + сравнение развёрнутого и свёрнутого состояния
export const Showcase: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const [activeHref, setActiveHref] = useState('#market');

    const renderNavContent = (onSelect?: (href: string) => void) => (
      <>
        <SidebarGroup>
          <SidebarItem
            href="#home"
            icon="HomeIcon"
            active={activeHref === '#home'}
            onClick={e => {
              e.preventDefault();
              onSelect?.('#home');
            }}
          >
            Главная
          </SidebarItem>
        </SidebarGroup>

        <Divider tone="subtle" />

        <SidebarGroup label="Основные проекты">
          <SidebarItem
            href="#tracker"
            icon="CheckBadgeIcon"
            active={activeHref === '#tracker'}
            onClick={e => {
              e.preventDefault();
              onSelect?.('#tracker');
            }}
          >
            Examples Tracker
          </SidebarItem>
          <SidebarItem
            href="#lp"
            icon="CalculatorIcon"
            active={activeHref === '#lp'}
            onClick={e => {
              e.preventDefault();
              onSelect?.('#lp');
            }}
          >
            LP Calculator
          </SidebarItem>
          <SidebarItem
            href="#market"
            icon="ChartBarIcon"
            active={activeHref === '#market'}
            onClick={e => {
              e.preventDefault();
              onSelect?.('#market');
            }}
          >
            Stalzone Market
          </SidebarItem>
        </SidebarGroup>

        <Divider tone="subtle" />

        <SidebarGroup label="Песочница">
          <SidebarItem
            href="#grail"
            icon="BookOpenIcon"
            active={activeHref === '#grail'}
            onClick={e => {
              e.preventDefault();
              onSelect?.('#grail');
            }}
          >
            Осквернённый Грааль
          </SidebarItem>
        </SidebarGroup>
      </>
    );

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Живой интерактивный сайдбар с переключением активного пункта */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Интерактивный режим (сворачивание и выбор активной вкладки)
          </Text>

          <Flex gap={0} className="bg-theme-base h-80 overflow-hidden rounded-sm border">
            <Sidebar collapsed={collapsed}>
              <SidebarHeader>
                {!collapsed && (
                  <Text variant="h5" intent="accent" truncate>
                    SANDBOX HUB
                  </Text>
                )}
                <IconButton
                  icon={collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'}
                  size="sm"
                  onClick={() => setCollapsed(prev => !prev)}
                  title={collapsed ? 'Развернуть' : 'Свернуть'}
                />
              </SidebarHeader>

              <SidebarBody>{renderNavContent(setActiveHref)}</SidebarBody>

              <SidebarFooter>
                {!collapsed && (
                  <Text variant="caption" mono>
                    v1.0.0 • Dense UI
                  </Text>
                )}
              </SidebarFooter>
            </Sidebar>

            <Flex direction="col" align="center" className="flex-1 p-4">
              <Text variant="h4">Рабочая область</Text>
              <Text variant="caption" mono>
                Активный маршрут: {activeHref}
              </Text>
            </Flex>
          </Flex>
        </Card>

        {/* Блок 2: Статическое сравнение (Expanded vs Collapsed) */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Сравнение состояний: Развёрнутый vs Свёрнутый
          </Text>

          <Flex align="stretch" gap={4} className="h-64">
            <div className="overflow-hidden rounded-sm border">
              <Sidebar className="h-130" collapsed={false}>
                <SidebarHeader>
                  <Text variant="h5" intent="accent">
                    Expanded
                  </Text>
                </SidebarHeader>
                <SidebarBody>{renderNavContent()}</SidebarBody>
              </Sidebar>
            </div>

            <div className="overflow-hidden rounded-sm border">
              <Sidebar className="h-130" collapsed>
                <SidebarHeader>
                  <IconButton icon="ChevronRightIcon" size="sm" />
                </SidebarHeader>
                <SidebarBody>{renderNavContent()}</SidebarBody>
              </Sidebar>
            </div>
          </Flex>
        </Card>
      </Flex>
    );
  },
};
