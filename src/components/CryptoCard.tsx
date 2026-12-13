import { Link } from 'react-router-dom';
import type { Crypto } from '../types/crypto';
import { useFavoritesStore } from '../favoritesStore';

interface Props {
  crypto: Crypto;
}

export default function CryptoCard({ crypto }: Props) {
  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(crypto.id)
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  return (
    <article className="crypto-card">
      <h2>{crypto.name}</h2>
      <p>{crypto.symbol.toUpperCase()}</p>
      <p>Precio: USD ${crypto.price.toFixed(2)}</p>

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(crypto.id)}
      >
        {isFavorite
          ? '★ Quitar de favoritos'
          : '☆ Agregar a favoritos'}
      </button>

      <Link to={`/criptomonedas/${crypto.id}`}>
        Ver detalle
      </Link>
    </article>
  );
}
