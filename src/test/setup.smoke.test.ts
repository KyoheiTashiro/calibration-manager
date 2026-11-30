import { describe, expect, it } from 'vitest';

describe('vitest.setup.ts', () => {
  it('dialogのshowModal/closeがpolyfillされている', () => {
    const dialog = document.createElement('dialog');
    document.body.append(dialog);

    expect(typeof dialog.showModal).toBe('function');
    expect(typeof dialog.close).toBe('function');

    dialog.showModal();
    expect(dialog.hasAttribute('open')).toBe(true);

    dialog.close();
    expect(dialog.hasAttribute('open')).toBe(false);
  });
});
