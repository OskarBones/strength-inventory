import '@testing-library/jest-dom';
import { render, screen } from '@/utils/tests/test-utils';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import * as api from '@/utils/api';

import List from './List';

import { exampleCityCPH, exampleCityHEL } from '@strength-inventory/test-utils';

let scrollTopRef = { current: 0 };

beforeEach(() => {
  vi.clearAllMocks();
});

vi.mock('@/utils/api', async () => {
  const originalApiModule = await vi.importActual('@/utils/api');

  return { ...originalApiModule, deleteCity: vi.fn() };
});

describe('Admin list for City', () => {
  beforeEach(() => {
    scrollTopRef = { current: 0 };
  });

  test('displays', async () => {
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
      .getByRole('button', { name: `${exampleCityHEL.name} (1 districts)` }));
  });

  test('sets selectedCityId when a city is clicked', async () => {
    const user = userEvent.setup();
    const setSelectedCityId = vi.fn();

    render(
      <List
        scrollTopRef={scrollTopRef}
        search=''
        setSearch={vi.fn()}
        cities={[exampleCityHEL, exampleCityCPH]}
        selectedCityId=''
        setSelectedCityId={setSelectedCityId}
        setFormMode={vi.fn()}
      />
    );

    await screen.findByRole('list');

    const cityToSelect = screen
      .getByRole('button', { name: `${exampleCityHEL.name} (1 districts)` });
    await user.click(cityToSelect);

    expect(setSelectedCityId).toHaveBeenCalledWith(exampleCityHEL.id);
  });

  describe('when deleting a city', () => {
    test('allows deleting a selected city without districts', async () => {
      const user = userEvent.setup();

      render(
        <List
          scrollTopRef={scrollTopRef}
          search=''
          setSearch={vi.fn()}
          cities={[exampleCityHEL, exampleCityCPH]}
          selectedCityId={exampleCityCPH.id}
          setSelectedCityId={vi.fn()}
          setFormMode={vi.fn()}
        />
      );

      await screen.findByRole('list');

      const selectedCity = screen
        .getByRole('button', { name: `${exampleCityCPH.name} (0 districts)` });
      expect(selectedCity).toBePressed();
      const deleteButton = screen.getByRole('button', { name: 'delete' });
      expect(deleteButton).toBeEnabled();
      await user.click(deleteButton);

      expect(api.deleteCity).toHaveBeenCalledWith(
        /* The component automatically calls deleteCity with
        auth.refresh and auth.logout as two additional and required arguments.
        Since those two cannot be imported from within AuthProvider,
        this test only checks the id argument. */
        expect.objectContaining({
          id: exampleCityCPH.id
        })
      );
    });

    test('disallows deleting a selected city with districts', async () => {
      render(
        <List
          scrollTopRef={scrollTopRef}
          search=''
          setSearch={vi.fn()}
          cities={[exampleCityHEL, exampleCityCPH]}
          selectedCityId={exampleCityHEL.id}
          setSelectedCityId={vi.fn()}
          setFormMode={vi.fn()}
        />
      );

      await screen.findByRole('list');

      const selectedCity = screen
        .getByRole('button', { name: `${exampleCityHEL.name} (1 districts)` });
      expect(selectedCity).toBePressed();
      const deleteButton = screen.getByRole('button', { name: 'delete' });
      expect(deleteButton).toBeDisabled();
    });
  });
});
