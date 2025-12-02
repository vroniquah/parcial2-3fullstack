import React, { useState } from 'react';

const AgregarProducto = () => {
  // Estado inicial del producto
  const [producto, setProducto] = useState({
    nombre: '',
    precio: '',
    stock: '',
    imagen: ''
  });

  // Función genérica para manejar los cambios en los inputs
  const handleChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value
    });
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch('http://localhost:8080/api/productos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(producto)
      });

      if (respuesta.ok) {
        alert("¡Producto agregado exitosamente!");
        // Limpiamos el formulario
        setProducto({ nombre: '', precio: '', stock: '', imagen: '' });
      } else {
        alert("Error al guardar el producto");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Agregar Nuevo Producto</h2>
      <form onSubmit={guardarProducto}>
        <div className="mb-3">
          <label>Nombre:</label>
          <input name="nombre" className="form-control" value={producto.nombre} onChange={handleChange} required />
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Precio:</label>
            <input name="precio" type="number" className="form-control" value={producto.precio} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label>Stock:</label>
            <input name="stock" type="number" className="form-control" value={producto.stock} onChange={handleChange} required />
          </div>
        </div>
        <div className="mb-3">
          <label>URL de Imagen:</label>
          <input name="imagen" type="text" className="form-control" value={producto.imagen} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-success">Guardar Producto</button>
      </form>
    </div>
  );
};

export default AgregarProducto;