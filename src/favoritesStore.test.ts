import { describe, it, expect, beforeEach } from 'vitest';
import { useFavoritesStore } from './favoritesStore';

describe('Store de favoritos', () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it('Agrega una criptomoneda a favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');

    expect(useFavoritesStore.getState().favorites)
      .toContain('bitcoin');
  });

  it('Elimina una criptomoneda de favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    useFavoritesStore.getState().toggleFavorite('bitcoin');

    expect(useFavoritesStore.getState().favorites)
      .not.toContain('bitcoin');
  });

  it('Permite guardar varios favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    useFavoritesStore.getState().toggleFavorite('ethereum');

    expect(useFavoritesStore.getState().favorites)
      .toHaveLength(2);
  });
});
