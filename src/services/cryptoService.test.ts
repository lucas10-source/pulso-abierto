import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchCryptos } from './cryptoService';

describe('Servicio de criptomonedas', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('Devuelve datos correctamente', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        bitcoin: { usd: 95000 },
      }),
    }));

    const result = await fetchCryptos();

    expect(result).toEqual([
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'btc',
        price: 95000,
      },
    ]);
  });

  it('Detecta un error HTTP', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    }));

    await expect(fetchCryptos()).rejects.toThrow('Error HTTP');
  });
});
