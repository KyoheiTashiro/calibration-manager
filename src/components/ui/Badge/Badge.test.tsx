import { Badge } from '@/components/ui/Badge';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

describe('Badge', () => {
  it('children を表示する', () => {
    render(<Badge>正常</Badge>);

    expect(screen.getByText('正常')).toBeInTheDocument();
  });

  it('className が基調クラスに追加で反映される', () => {
    render(<Badge className='bg-green-100 text-green-800'>正常</Badge>);

    const badge = screen.getByText('正常');
    expect(badge.className).toContain('inline-flex');
    expect(badge.className).toContain('bg-green-100');
    expect(badge.className).toContain('text-green-800');
  });
});
