import React, { useState } from 'react';
import Catalogo from './pages/Catalogo';
import Registro from './pages/Registro';
import Carrito from './components/Carrito';
import FormEnvio from './components/FormEnvio';
import './styles/style.css';

function App() {
  const [carrito, setCarrito] = useState([]);
  const [descuento, setDescuento] = useState(0);
  const [beneficio, setBeneficio] = useState('');
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  const agregarAlCarrito = (nombre, precio, mensaje = '') => {
    setCarrito(prev => {
      const existente = prev.find(p => p.nombre === nombre && p.mensaje === mensaje);
      if (existente) {
        return prev.map(p =>
          p.nombre === nombre && p.mensaje === mensaje
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      } else {
        return [...prev, { nombre, precio, cantidad: 1, mensaje }];
      }
    });
  };

  const eliminarDelCarrito = (index) => {
    setCarrito(prev => prev.filter((_, i) => i !== index));
  };

  const cerrarCarrito = (vaciar = false) => {
    if (vaciar) setCarrito([]);
    setMostrarCarrito(false);
  };

  const finalizarCompra = () => {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío 🛒');
      return;
    }

    let total = 0;
    let detalle = '🧾 BOLETA PASTELERÍA MIL SABORES\n\n';

    carrito.forEach((prod) => {
      const precioFinal = prod.precio - (prod.precio * descuento);
      const subtotal = precioFinal * prod.cantidad;
      total += subtotal;
      detalle += `${prod.nombre} x${prod.cantidad} = $${subtotal.toLocaleString('es-CL')}\n`;
      if (prod.mensaje) detalle += `   ➝ Mensaje: "${prod.mensaje}"\n`;
    });

    if (beneficio) detalle += `\nBeneficio aplicado: ${beneficio}\n`;
    detalle += `TOTAL: $${total.toLocaleString('es-CL')}\n`;
    detalle += `N° de orden: ${Math.floor(Math.random() * 100000)}`;

    alert(detalle);
    setCarrito([]);
  };

  return (
    <>
      <Catalogo agregarAlCarrito={agregarAlCarrito} />
      <Registro
        setDescuento={setDescuento}
        setBeneficio={setBeneficio}
        beneficio={beneficio}
        carrito={carrito}
        setCarrito={setCarrito}
      />
      <FormEnvio />
      {mostrarCarrito && (
        <Carrito
          carrito={carrito}
          eliminarDelCarrito={eliminarDelCarrito}
          beneficio={beneficio}
          descuento={descuento}
          cerrarCarrito={cerrarCarrito}
          finalizarCompra={finalizarCompra}
        />
      )}
      <button id="abrirCarrito" onClick={() => setMostrarCarrito(true)}>🛒 Ver Carrito</button>
    </>
  );
}

export default App;