import { SERVICE_ITEM_STATUS } from '@/domain/serviceItemStatus';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactElement } from 'react';

import { StatusBadge } from './StatusBadge';

const meta = {
  title: 'Domain/StatusBadge',
  component: StatusBadge,
} satisfies Meta<typeof StatusBadge>;

export default meta;

export const AllStatuses: StoryObj<typeof meta> = {
  args: {
    status: SERVICE_ITEM_STATUS.OK,
  },
  render: (): ReactElement => (
    <div className='flex flex-wrap gap-2'>
      {Object.values(SERVICE_ITEM_STATUS).map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  ),
};
