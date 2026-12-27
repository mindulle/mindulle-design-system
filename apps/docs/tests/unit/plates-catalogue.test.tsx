import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { PlatesCatalogue, PLATES_REGISTRY } from '@/components/specimen/PlatesCatalogue';

afterEach(() => cleanup());

describe('/plates interactive catalogue', () => {
  it('keeps all 22 plates and exposes the six requested filter categories', () => {
    const { container, getAllByRole } = render(<PlatesCatalogue />);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(22);
    expect(PLATES_REGISTRY).toHaveLength(22);

    const filterGroup = container.querySelector(
      '[aria-label="Filter specimen plates by category"]'
    );
    expect(filterGroup).toBeTruthy();
    const filters = getAllByRole('button');
    const keys = filters.map((button) => button.getAttribute('data-plates-filter')).filter(Boolean);
    expect(keys).toEqual(['all', 'Form', 'Feedback', 'Navigation', 'Display', 'Brand']);

    const formFilter = container.querySelector('[data-plates-filter="Form"]') as HTMLButtonElement;
    fireEvent.click(formFilter);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(6);
    expect(container.querySelector('[data-plates-count]')?.textContent).toContain('6 / 22 plates');
  });

  it('filters instantly by search query and shows an empty state for no matches', () => {
    const { container } = render(<PlatesCatalogue />);
    const search = container.querySelector('[data-plates-search]') as HTMLInputElement;
    expect(search).toBeTruthy();
    expect(search.getAttribute('aria-label')).toBe('도판 검색');

    fireEvent.change(search, { target: { value: 'toast' } });
    const visible = container.querySelectorAll('[data-plate]');
    expect(visible).toHaveLength(1);
    expect(visible[0].getAttribute('data-plate')).toBe('PL. 18');
    expect(container.querySelector('[data-plates-count]')?.textContent).toContain('1 / 22 plates');

    fireEvent.change(search, { target: { value: '정말없는검색어' } });
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(0);
    expect(container.querySelector('[data-plates-empty]')).toBeTruthy();

    const clear = Array.from(container.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Clear'
    );
    expect(clear).toBeTruthy();
    fireEvent.click(clear as Element);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(22);
  });

  it('combines category filter and query and marks plates with NIGHT blueprint stage class', () => {
    const { container } = render(<PlatesCatalogue />);
    fireEvent.click(container.querySelector('[data-plates-filter="Brand"]') as Element);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(2);
    const search = container.querySelector('[data-plates-search]') as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'sonagi' } });
    const visible = container.querySelectorAll('[data-plate]');
    expect(visible).toHaveLength(1);
    expect(visible[0].getAttribute('data-plate')).toBe('PL. 22');
    expect(visible[0].querySelector('.mds-plates-stage.mds-blueprint-grid')).toBeTruthy();
  });
});
