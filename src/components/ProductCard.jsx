import React from 'react';

const handleAddToCart = (name, price) => {
  alert(`✅ ¡Pastel "${name}" agregado al carrito por $${price.toLocaleString('es-CL')} CLP!`);
};

const ProductCard = ({ product }) => {
  return (
    <div className="col-md-4 col-sm-6 col-xs-12 mb-4">
      <div className="producto" data-cat={product.category}>
        <img src={product.image} alt={product.name} /> 
        <h3>{product.name}</h3>
        <p><strong>${product.price.toLocaleString('es-CL')} CLP</strong></p>
        <p>{product.description}</p>
        <button 
          className="btn btn-warning"
          onClick={() => handleAddToCart(product.name, product.price)} 
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;