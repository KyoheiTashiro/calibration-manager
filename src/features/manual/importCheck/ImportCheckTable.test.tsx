import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import { ImportCheckTable } from './ImportCheckTable';

describe('ImportCheckTable', () => {
  it('チェック内容は省略用のラッパーを挟まず全文を折り返して表示する', () => {
    render(<ImportCheckTable kind='serviceOrders' />);

    const row = screen.getByRole('row', { name: /^orderedDate/u });
    const description = within(row).getAllByRole('cell').at(-1);
    expect(description).toHaveTextContent(
      'status が planned の場合は空欄、ordered / inCalibration / returned / completed の場合は必須、cancelled の場合は任意。YYYY-MM-DD 形式の日付(暦上存在する日付)',
    );
    expect(description?.querySelector('.truncate')).toBeNull();
  });

  it('CSVに書く値だけを code 要素にし、かっこ内の説明は含めない(D-112)', () => {
    render(<ImportCheckTable kind='persons' />);

    const trueValue = screen.getByText('true', { selector: 'code' });
    expect(trueValue.closest('td')).toHaveTextContent('true(有効) / false(無効) のいずれか');
  });
});
