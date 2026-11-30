import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';

const meta = {
  title: 'UI/Badge',
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    children: 'バッジ',
  },
};

export const ColorInjection: StoryObj<typeof meta> = {
  args: {
    className: 'bg-green-100 text-green-800',
    children: '承認済み',
  },
};
