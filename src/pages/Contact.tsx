import { useState } from 'react';
import { z } from 'zod';
import { Link } from 'react-router-dom';

const schema = z.object({
  nombre: z.string().trim().min(3, 'Ingresá un nombre válido'),
  email: z.string().email('Ingresá un email válido'),
  mensaje: z.string().trim().min(10, 'Mínimo 10 caracteres'),
});

export default function Contact() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [resultado, setResultado] = useState('');

  function validar() {
    const result = schema.safeParse({
      nombre,
      email,
      mensaje,
    });

    if (!result.success) {
      setResultado(result.error.issues[0].message);
      return;
    }

    setResultado('Formulario validado correctamente');
  }

  return (
    <main>
      <Link to="/">Volver al inicio</Link>
      <h1>Contacto</h1>

      <form onSubmit={e => {
        e.preventDefault();
        validar();
      }} noValidate>
        <p>
          <input
            placeholder="Nombre"
            aria-label="Nombre"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
          />
        </p>

        <p>
          <input
            type="email"
            placeholder="Correo electrónico"
            aria-label="Correo electrónico"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </p>

        <p>
          <textarea
            placeholder="Mensaje"
            aria-label="Mensaje"
            value={mensaje}
            onChange={e => setMensaje(e.target.value)}
          />
        </p>

        <button type="submit">Enviar</button>
      </form>

      <p role="status">{resultado}</p>
    </main>
  );
}