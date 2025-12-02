// src/__tests__/ProductCard.test.jsx

import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductCard from '../src/components/ProductCard'; // Asegúrate de que la ruta sea correcta

// Mock global.alert para evitar errores en las pruebas
global.alert = jest.fn();

// Describe el conjunto de pruebas para el componente ProductCard
describe('ProductCard Component', () => {
  const mockProduct = { 
    id: 1, 
    name: 'Torta de Selva Negra', 
    price: 28000, 
    description: 'El clásico sabor a cereza y chocolate.', 
    image: 'img/torta-selvanegra.jpg'
  };

  // Test 1: Comprueba el renderizado de datos (IL 2.2.1: Uso de Props)
  test('debe mostrar el nombre y el precio del pastel pasado por props', () => {
    render(<ProductCard product={mockProduct} />);
    
    // Verificar que el nombre del pastel está en el documento
    expect(screen.getByRole('heading', { name: /Torta de Selva Negra/i })).toBeInTheDocument();
    
    // Verificar que el precio está en el documento, formateado
    expect(screen.getByText(/\$28\.000 CLP/i)).toBeInTheDocument();
  });

  // Test 2: Comprueba la simulación de eventos (IL 2.2.1: Manejo de Eventos)
  test('debe llamar a la función de carrito cuando se hace clic en el botón', () => {
    render(<ProductCard product={mockProduct} />);
    
    // Buscar el botón por su texto
    const button = screen.getByRole('button', { name: /Agregar al carrito/i });
    
    // Simular un evento de clic
    fireEvent.click(button);
    
    // Comprobar que la función global.alert (que usamos como mock) fue llamada
    expect(global.alert).toHaveBeenCalledWith(
      '✅ ¡Pastel "Torta de Selva Negra" agregado al carrito por $28.000 CLP!'
    );
  });
});