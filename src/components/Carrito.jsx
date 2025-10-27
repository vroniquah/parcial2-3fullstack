import React from 'react';
import '../styles/style.css';

function Carrito({ carrito, eliminarDelCarrito, beneficio, descuento, cerrarCarrito }) {
  const total = carrito.reduce((acc, prod) => {
    const precioFinal = prod.precio - (prod.precio * descuento);
    return acc + precioFinal * prod.cantidad;
  }, 0);

  return (
    <aside id="carrito" className="visible">
      <button id="cerrarCarrito" onClick={cerrarCarrito}>✖</button>
      <h2>🛒 Carrito</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío 🛒</p>
      ) : (
        <>
          {carrito.map((prod, index) => {
            const precioFinal = prod.precio - (prod.precio * descuento);
            const subtotal = precioFinal * prod.cantidad;
            return (
              <div key={index} className="carrito-item">
                <strong>{prod.nombre}</strong>
                {prod.mensaje && ` (Mensaje: "${prod.mensaje}")`}<br />
                Cant: {prod.cantidad} - ${subtotal.toLocaleString('es-CL')}
                <button onClick={() => eliminarDelCarrito(index)}>X</button>
              </div>
            );
          })}
          <p><strong>Total: ${total.toLocaleString('es-CL')}</strong></p>
          {beneficio && <p>{beneficio}</p>}
          <button onClick={() => cerrarCarrito(true)}>Vaciar carrito</button>
        </>
      )}
    </aside>
  );
}

export default Carrito;