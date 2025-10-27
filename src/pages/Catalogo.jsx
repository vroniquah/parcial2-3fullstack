import React, { useState } from 'react';
import productos from '../data/productos';
import '../styles/style.css';

function Catalogo({ agregarAlCarrito }) {
  const [categoria, setCategoria] = useState('all');

  const categorias = [
    'Tortas Cuadradas',
    'Tortas Circulares',
    'Postres Individuales',
    'Productos Sin Azúcar',
    'Pastelería Tradicional',
    'Productos Sin Gluten',
    'Productos Vegana',
    'Tortas Especiales',
  ];

  const productosFiltrados = categoria === 'all'
    ? productos
    : productos.filter(p => p.categoria === categoria);

  return (
    <div>
      <header className="text-center p-3">
        🎂 Catálogo de Productos 🎂
      </header>

      <div className="text-center p-3">
        <button onClick={() => setCategoria('all')}>Todos</button>
        {categorias.map(cat => (
          <button key={cat} onClick={() => setCategoria(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <section className="catalogo" id="catalogo">
        {productosFiltrados.map((prod, index) => (
          <div className="producto" key={index}>
            <img src={prod.imagen} alt={prod.nombre} />
            <h3>{prod.nombre}</h3>
            <p><strong>${prod.precio.toLocaleString('es-CL')}</strong></p>
            <p>{prod.descripcion}</p>
            <button onClick={() => agregarAlCarrito(prod.nombre, prod.precio)}>
              Agregar al carrito
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Catalogo;