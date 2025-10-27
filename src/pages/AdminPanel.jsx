import React, { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/productService'; 
// Asegúrate de que las rutas sean correctas

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({});
  const [editingId, setEditingId] = useState(null);

  // Cargar productos al inicio (READ)
  const fetchProducts = () => {
    setProducts(getProducts());
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Manejar cambios en el formulario
  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  // 1. CREAR Producto
  const handleCreate = (e) => {
    e.preventDefault();
    createProduct(newProduct);
    setNewProduct({}); // Limpiar formulario
    fetchProducts(); // Recargar lista
  };

  // 2. ELIMINAR Producto
  const handleDelete = (id) => {
    if (window.confirm(`¿Estás seguro de eliminar el pastel con ID ${id}?`)) {
      deleteProduct(id);
      fetchProducts(); // Recargar lista
    }
  };

  // 3. ACTUALIZAR Producto (Lógica resumida)
  const handleUpdate = (e) => {
    e.preventDefault();
    // En un caso real, la validación iría aquí
    updateProduct(editingId, newProduct);
    setEditingId(null);
    setNewProduct({});
    fetchProducts();
  };
  
  // (El formulario debe ir aquí y usar las funciones handleCreate, handleUpdate, etc.)

  return (
    <div className="container p-4">
      <h2>Panel de Administración CRUD</h2>
      
      {/* Formulario de Creación/Edición (Crea tu propio formulario aquí) */}
      <div className="card p-3 mb-4">
        <h4>{editingId ? 'Editar Pastel' : 'Crear Nuevo Pastel'}</h4>
        <form onSubmit={editingId ? handleUpdate : handleCreate}>
          {/* Implementa los campos: Nombre, Precio, Categoría, etc. */}
          <input type="text" name="name" value={newProduct.name || ''} onChange={handleChange} placeholder="Nombre del Pastel" required />
          {/* ... otros inputs ... */}
          <button type="submit" className="btn btn-primary mt-2">
            {editingId ? 'Guardar Cambios' : 'Crear Pastel'}
          </button>
        </form>
      </div>

      {/* Listado de Productos con Botones de Acción (DELETE y EDITAR) */}
      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${product.price.toLocaleString('es-CL')}</td>
              <td>
                <button 
                  className="btn btn-sm btn-info me-2" 
                  onClick={() => { setEditingId(product.id); setNewProduct(product); }}
                >
                  Editar
                </button>
                <button 
                  className="btn btn-sm btn-danger" 
                  onClick={() => handleDelete(product.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;