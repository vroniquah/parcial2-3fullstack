import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/productService'; // ESTA ES LA ÚNICA DECLARACIÓN

const Home = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    // AQUÍ ES DONDE SE USA, NO DONDE SE VUELVE A DECLARAR
    const allProducts = getProducts(); 
    setProducts(allProducts);
  }, []);

  // ...
};

export default Home;