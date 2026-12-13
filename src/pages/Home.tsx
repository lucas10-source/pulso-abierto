import { useEffect, useState } from 'react';
import type { Crypto } from '../types/crypto';
import { fetchCryptos } from '../services/cryptoService';
import CryptoCard from '../components/CryptoCard';
import SearchBar from '../components/SearchBar';
import { useFavoritesStore } from '../favoritesStore';

export default function Home() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [retry, setRetry] = useState(0);

  const favoritesCount = useFavoritesStore(
    (state) => state.favorites.length
  );

  useEffect(() => {
    let active = true;

    fetchCryptos()
      .then((data) => {
        if (active) setCryptos(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Error al cargar los datos'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retry]);

  const filteredCryptos = cryptos.filter(
    (crypto) =>
      crypto.name.toLowerCase().includes(search.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>Pulso Abierto</h1>
      <p>Consulta de criptomonedas</p>

      <p>★ Favoritos: {favoritesCount}</p>

      <SearchBar search={search} onSearch={setSearch} />

      {loading && <p>Cargando...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError('');
              setCryptos([]);
              setRetry((n) => n + 1);
            }}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p>Resultados: {filteredCryptos.length}</p>

          {filteredCryptos.length === 0 && (
            <p>No se encontraron criptomonedas.</p>
          )}

          <div className="crypto-grid">
            {filteredCryptos.map((crypto) => (
              <CryptoCard key={crypto.id} crypto={crypto} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
