import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CryptoDetail from './pages/CryptoDetail';
import Contact from './pages/Contact';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Inicio</Link>
        {' | '}
        <Link to="/contacto">Contacto</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/criptomonedas/:id"
          element={<CryptoDetail />}
        />
        <Route path="/contacto" element={<Contact />} />
        <Route
          path="*"
          element={
            <main>
              <h1>404 - Página no encontrada</h1>
              <p>La dirección solicitada no existe.</p>
              <Link to="/">Volver al inicio</Link>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}