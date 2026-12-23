import { ROUTES } from '@/constants/routes';
import { ServiceItemList } from '@/features/serviceItems/list';
import { setupStoreIsolation } from '@/test/renderWithStore';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';

beforeEach(setupStoreIsolation);

describe('ServiceItemList: 空状態', () => {
  it('追加方法を案内し、「機器一覧へ」で機器一覧へ遷移する', async () => {
    render(
      <MemoryRouter initialEntries={[ROUTES.SERVICE_ITEM_LIST]}>
        <Routes>
          <Route path={ROUTES.SERVICE_ITEM_LIST} element={<ServiceItemList />} />
          <Route path={ROUTES.EQUIPMENT_LIST} element={<p>機器一覧画面</p>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('機器の詳細画面から追加できます')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '機器一覧へ' }));
    expect(await screen.findByText('機器一覧画面')).toBeInTheDocument();
  });
});
