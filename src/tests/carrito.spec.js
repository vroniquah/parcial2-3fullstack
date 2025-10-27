import { agregarAlCarrito } from '../components/Carrito';

describe('agregarAlCarrito', () => {
  it('agrega un producto nuevo al carrito', () => {
    const carrito = [];
    const nuevo = { nombre: 'Torta', precio: 5000, mensaje: '' };
    const resultado = agregarAlCarrito(carrito, nuevo);
    expect(resultado.length).toBe(1);
    expect(resultado[0].cantidad).toBe(1);
  });
});