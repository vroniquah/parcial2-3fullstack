// La lista de productos (similar a una base de datos)
let products = [
  // Adaptado de catalogo.html
  { id: 1, name: 'Torta de Selva Negra', price: 28000, category: 'Tortas Cuadradas', description: 'El clásico sabor a cereza y chocolate.', image: 'img/torta-selvanegra.jpg' },
  { id: 2, name: 'Tarta de Nuez y Miel', price: 25000, category: 'Pastelería Tradicional', description: 'Una tarta rústica con nueces tostadas y miel.', image: 'img/tarta-nuez.jpg' },
  { id: 3, name: 'Torta Vegana de Frutos Rojos', price: 30000, category: 'Productos Vegana', description: 'Deliciosa opción vegana con frutas frescas.', image: 'img/torta-vegana.jpg' },
  { id: 4, name: 'Torta de Chocolate Sin Azúcar', price: 29000, category: 'Productos Sin Azúcar', description: 'Chocolate intenso sin la culpa.', image: 'img/chocolate.jpg' },
  { id: 5, name: 'Cheesecake de Frambuesa', price: 5500, category: 'Postres Individuales', description: 'Individual y cremoso.', image: 'img/CheessecakeFrutilla.webp' },
  // Agrega todos los demás productos de tu catalogo.html aquí...
];

// Requisito: Operaciones CRUD obligatorias

// 1. Leer (Read) - Todos
export const getProducts = () => {
  return products;
};

// 2. Leer (Read) - Por ID (para la vista de detalle)
export const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

// 3. Crear (Create)
export const createProduct = (newProduct) => {
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  products.push({ ...newProduct, id: newId });
};

// 4. Actualizar (Update)
export const updateProduct = (id, updatedFields) => {
  const index = products.findIndex(p => p.id === parseInt(id));
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedFields };
    return true;
  }
  return false;
};

// 5. Eliminar (Delete)
export const deleteProduct = (id) => {
  const initialLength = products.length;
  products = products.filter(p => p.id !== parseInt(id));
  return products.length < initialLength;
};