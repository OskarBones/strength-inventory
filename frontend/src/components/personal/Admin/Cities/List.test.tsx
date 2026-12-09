import '@testing-library/jest-dom';
import { render, screen } from '@/utils/tests/test-utils';
import { vi } from 'vitest';

import List from './List';

import { exampleCityCPH, exampleCityHEL } from '@strength-inventory/test-utils';

describe('Admin list for City', () => {
  test('displays', async () => {
    const scrollTopRef = { current: 0 };

    render(
      <List
        scrollTopRef={scrollTopRef}
        search=''
        setSearch={vi.fn()}
        cities={[exampleCityHEL, exampleCityCPH]}
        selectedCityId=''
        setSelectedCityId={vi.fn()}
        setFormMode={vi.fn()}
      />
    );

    await screen.findByRole('list');

    expect(screen
      .getByRole('button', { name: `${exampleCityHEL.name} (0 districts)` }));
  });
});
