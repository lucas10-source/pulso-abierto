import type { Crypto } from '../types/crypto';

const coins = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'eth' },
  { id: 'solana', name: 'Solana', symbol: 'sol' },
];

const coinIds = coins.map((coin) => coin.id).join(',');

const API_URL =
  `https://api.coingecko.com/api/v3/simple/price?ids=${coinIds}&vs_currencies=usd`;

export async function fetchCryptos(): Promise<Crypto[]> {
  const response = await fetch(API_URL);

  if (response.status === 429) {
    throw new Error('Demasiadas solicitudes. Intente nuevamente.');
  }

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const data = await response.json();

  return coins
    .filter((coin) => Number.isFinite(data[coin.id]?.usd))
    .map((coin) => ({
      ...coin,
      price: data[coin.id].usd,
    }));
}
