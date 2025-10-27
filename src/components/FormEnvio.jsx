import React, { useState } from 'react';
import '../styles/style.css';

function FormEnvio() {
  const [codigo, setCodigo] = useState('');
  const [fecha, setFecha] = useState('');
  const [resultado, setResultado] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!codigo.trim()) {
      setResultado("❌ Por favor, ingresa tu código de seguimiento.");
    } else {
      setResultado(
        `📦 El pedido con código <b>${codigo}</b> está en tránsito. 🚚 Fecha estimada de entrega: <b>${fecha || "pendiente de elegir"}</b>`
      );
    }
  };

  return (
    <section id="envios" className="seccion">
      <h2>Gestión de Envíos</h2>
      <p>Ofrecemos seguimiento de envíos en tiempo real y la posibilidad de elegir tu fecha de entrega preferida.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="codigoEnvio">Código de Seguimiento:</label>
        <input
          type="text"
          id="codigoEnvio"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="Ej: ABC123"
        />

        <label htmlFor="fechaEntrega">Selecciona tu fecha de entrega:</label>
        <input
          type="date"
          id="fechaEntrega"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button type="submit">Consultar Envío</button>
      </form>

      <div id="resultadoEnvio" dangerouslySetInnerHTML={{ __html: resultado }} />
    </section>
  );
}

export default FormEnvio;