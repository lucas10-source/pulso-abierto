// @vitest-environment jsdom

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import { fetchCryptos } from '../services/cryptoService';
import { useFavoritesStore } from '../favoritesStore';

vi.mock('../services/cryptoService');

const bitcoin = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  price: 95000,
};

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

describe('Interfaz de Pulso Abierto', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favorites: [] });
  });

  afterEach(() => {
    cleanup();
  });

  it('Permite agregar y quitar favoritos', async () => {
    vi.mocked(fetchCryptos).mockResolvedValue([bitcoin]);

    renderHome();

    const user = userEvent.setup();

    await user.click(
      await screen.findByRole('button', {
        name: /Agregar a favoritos/i,
      })
    );

    expect(
      screen.getByRole('button', {
        name: /Quitar de favoritos/i,
      })
    ).toBeTruthy();

    await user.click(
      screen.getByRole('button', {
        name: /Quitar de favoritos/i,
      })
    );

    expect(
      screen.getByRole('button', {
        name: /Agregar a favoritos/i,
      })
    ).toBeTruthy();
  });

  it('Muestra los datos de una consulta exitosa', async () => {
    vi.mocked(fetchCryptos).mockResolvedValue([bitcoin]);

    renderHome();

    expect(screen.getByText('Cargando...')).toBeTruthy();
    expect(await screen.findByText('Bitcoin')).toBeTruthy();
  });

  it('Muestra un error y permite reintentar', async () => {
    vi.mocked(fetchCryptos)
      .mockRejectedValueOnce(new Error('Error de consulta'))
      .mockResolvedValueOnce([bitcoin]);

    renderHome();

    expect(await screen.findByRole('alert')).toBeTruthy();

    const user = userEvent.setup();

    await user.click(
      screen.getByRole('button', { name: /Reintentar/i })
    );

    expect(await screen.findByText('Bitcoin')).toBeTruthy();
  });
});
