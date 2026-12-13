import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Crypto } from '../types/crypto';
import { fetchCryptos } from '../services/cryptoService';
import { useFavoritesStore } from '../favoritesStore';

export default function CryptoDetail() {
  const { id } = useParams();
  const [crypto, setCrypto] = useState<Crypto>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(id ?? '')
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');
    setCrypto(undefined);

    fetchCryptos()
      .then((data) => {
        if (active) {
          setCrypto(data.find((coin) => coin.id === id));
        }
      })
      .catch(() => {
        if (active) {
          setError('Error al cargar los datos');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id, retry]);

  return (
    <main>
      <Link to="/">Volver al inicio</Link>

      {loading && <p>Cargando...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button onClick={() => setRetry((n) => n + 1)}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && crypto && (
        <>
          <h1>{crypto.name}</h1>
          <p>Símbolo: {crypto.symbol.toUpperCase()}</p>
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
        </>
      )}

      {!loading && !error && !crypto && (
        <p>Criptomoneda no encontrada.</p>
      )}
    </main>
  );
}
