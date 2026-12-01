import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Card } from '../card';
import { Divider } from '../divider';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Text } from '../text';

import { Joiner } from './joiner';

const meta: Meta<typeof Joiner> = {
  title: 'Primitives/Joiner',
  component: Joiner,
  argTypes: {
    separator: {
      options: ['dot', 'slash', 'chevron'],
      mapping: {
        dot: ' • ',
        slash: ' / ',
        chevron: <Icon icon="ChevronRightIcon" size="sm" intent="muted" />,
      },
      control: { type: 'inline-radio' },
    },
    items: { control: false },
  },
  args: {
    separator: 'dot',
    items: ['The Forge', 'Jita IV - Moon 4', '0.9 Security', 'Sell Order'],
  },
};

export default meta;
type Story = StoryObj<typeof Joiner>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Card>
      <Flex align="center" justify="center" gap={1}>
        <Joiner {...args} />
      </Flex>
    </Card>
  ),
};

// 2. Витрина: Метаданные, хлебные крошки, вертикальные разделители и фильтрация пустых значений
export const Showcase: Story = {
  render: () => {
    const showOptionalTag = false;

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Метаданные с разделителем по умолчанию и фильтрацией пустых элементов */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Метаданные и авто-фильтрация пустых значений (null / false / undefined)
          </Text>

          <Flex direction="col">
            <Text variant="caption" mono>
              <Joiner items={['Tritanium', '250 000 ед.', '4.12 ISK']} />
            </Text>

            <Text variant="caption" mono>
              <Joiner items={['Регион: Domain', showOptionalTag && 'Скрытый тег', null, undefined, 'Станция: Amarr VIII']} />
            </Text>
          </Flex>
        </Card>

        {/* Блок 2: Кастомные JSX-разделители (хлебные крошки и бейджи) */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Кастомные JSX-разделители (иконки и Divider)
          </Text>

          <Flex direction="col" gap={2}>
            {/* Хлебные крошки */}
            <Flex align="center" justify="center" gap={1}>
              <Joiner
                separator={<Icon icon="ChevronRightIcon" size="sm" intent="muted" />}
                items={[
                  <Text key="1" variant="caption" intent="muted">
                    Маркет
                  </Text>,
                  <Text key="2" variant="caption" intent="muted">
                    Производство
                  </Text>,
                  <Text key="3" variant="caption" className="font-medium">
                    Чертежи T2
                  </Text>,
                ]}
              />
            </Flex>

            {/* Бейджи с вертикальным разделителем */}
            <Flex align="center" justify="center" className="h-5">
              <Joiner
                separator={<Divider orientation="vertical" />}
                items={[
                  <Badge key="b1" size="sm" intent="success">
                    Онлайн
                  </Badge>,
                  <Badge key="b2" size="sm" intent="info">
                    Синхронизировано
                  </Badge>,
                  <Text key="b3" variant="caption" mono>
                    Обновлено 2 мин. назад
                  </Text>,
                ]}
              />
            </Flex>
          </Flex>
        </Card>
      </Flex>
    );
  },
};
