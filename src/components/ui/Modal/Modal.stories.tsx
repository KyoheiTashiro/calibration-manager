import { Button } from '@/components/ui/Button/Button';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Modal } from './Modal';

const meta = {
  title: 'UI/Modal',
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;

export const WithFooter: StoryObj<typeof meta> = {
  args: {
    open: true,
    title: '機器情報の編集',
    onClose: (): void => undefined,
    children: <p className='text-sm text-slate-700'>モーダル本文のサンプルです。</p>,
    footer: (
      <>
        <Button variant='secondary'>キャンセル</Button>
        <Button variant='primary'>保存</Button>
      </>
    ),
  },
};

export const DirtyWithDiscardConfirm: StoryObj<typeof meta> = {
  args: {
    open: true,
    title: '機器情報の編集',
    isDirty: true,
    onClose: (): void => undefined,
    children: <p className='text-sm text-slate-700'>編集中の内容があります。</p>,
  },
};
