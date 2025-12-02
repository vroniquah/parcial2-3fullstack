it('debería devolver stock FALSE si pido más pasteles de los que quedan', function() {
    const stockActual = 5;
    const pedidoCliente = 10; // Pide más de lo que hay
    expect(hayStockDisponible(stockActual, pedidoCliente)).toBe(false);
  });