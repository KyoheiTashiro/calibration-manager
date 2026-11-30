import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactElement, type ReactNode } from 'react';

import { Tabs } from './Tabs';

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
} satisfies Meta<typeof Tabs>;

export default meta;

const SAMPLE_TABS = [
  { key: 'tab-one', label: '概要' },
  { key: 'tab-two', label: '点検・校正項目' },
  { key: 'tab-three', label: '履歴' },
] as const;

const TabsDemo = ({ actions }: { actions?: ReactNode }): ReactElement => {
  const [activeKey, setActiveKey] = useState('tab-one');

  return (
    <Tabs tabs={SAMPLE_TABS} activeKey={activeKey} onChange={setActiveKey} actions={actions} />
  );
};

export const Default: StoryObj<typeof meta> = {
  args: {
    tabs: SAMPLE_TABS,
    activeKey: 'tab-one',
    onChange: (): void => undefined,
  },
  render: (): ReactElement => <TabsDemo />,
};

export const WithActions: StoryObj<typeof meta> = {
  args: {
    tabs: SAMPLE_TABS,
    activeKey: 'tab-one',
    onChange: (): void => undefined,
  },
  render: (): ReactElement => (
    <TabsDemo
      actions={
        <button type='button' className='text-sm text-slate-600'>
          全て既読
        </button>
      }
    />
  ),
};
