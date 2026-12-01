import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card, CardBody } from '../card';
import { Flex } from '../flex';

import { Progress } from './progress';

const meta = {
  title: 'Feedback/Progress',
  component: Progress,
  tags: ['autodocs'],
  decorators: [
    Story => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    max: {
      control: { type: 'number', min: 1 },
    },
    variant: {
      control: 'select',
      options: ['default', 'dark'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    intent: {
      control: 'select',
      options: ['accent', 'success', 'warning', 'danger', 'info'],
    },
  },
  args: {
    value: 65,
    max: 100,
    variant: 'default',
    size: 'md',
    intent: 'accent',
    showValue: false,
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabelAndValue: Story = {
  args: {
    label: 'Загрузка файлов',
    value: 72,
    showValue: true,
  },
};

export const CustomFormat: Story = {
  args: {
    label: 'Активные клиенты',
    value: 46,
    max: 50,
    showValue: true,
    intent: 'danger',
    formatValue: (val, max) => `${val} / ${max}`,
  },
};

export const Intents: Story = {
  render: () => (
    <Flex direction="col" gap={4} fullWidth>
      <Progress label="Accent (по умолчанию)" value={60} showValue intent="accent" />
      <Progress label="Success" value={100} showValue intent="success" />
      <Progress label="Info" value={45} showValue intent="info" />
      <Progress label="Warning" value={80} showValue intent="warning" />
      <Progress label="Danger (лимит почти исчерпан)" value={94} showValue intent="danger" />
    </Flex>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Flex direction="col" gap={4} fullWidth>
      <Progress label="Small (sm)" value={50} size="sm" showValue />
      <Progress label="Medium (md)" value={50} size="md" showValue />
      <Progress label="Large (lg)" value={50} size="lg" showValue />
    </Flex>
  ),
};

export const VariantsInContext: Story = {
  render: () => (
    <Flex direction="col" gap={4} fullWidth>
      <Card variant="default">
        <CardBody>
          <Progress label="Трек dark внутри default карточки" value={68} variant="dark" showValue />
        </CardBody>
      </Card>

      <Card variant="dark">
        <CardBody>
          <Progress label="Трек default внутри dark карточки" value={68} variant="default" showValue />
        </CardBody>
      </Card>
    </Flex>
  ),
};

export const ClampedValues: Story = {
  render: () => (
    <Flex direction="col" gap={4} fullWidth>
      <Progress label="Отрицательное значение (-20 -> 0%)" value={-20} showValue />
      <Progress label="Превышение максимума (150 -> 100%)" value={150} showValue intent="danger" />
    </Flex>
  ),
};
