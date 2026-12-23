import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import { ImportCheckTable } from './ImportCheckTable';

describe('ImportCheckTable', () => {
  it('チェック内容は省略用のラッパーを挟まず全文を折り返して表示する', () => {
    render(<ImportCheckTable kind='serviceOrders' />);

    const description = screen.getByText(/^status が planned の場合は空欄/u);
    expect(description.tagName).toBe('TD');
    expect(description).not.toHaveClass('truncate');
  });
});
