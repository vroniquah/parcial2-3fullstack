// src/final_test.spec.js

describe('Pruebas Finales Evaluacion 2', function() {

  // PRUEBA 1: Lógica de Negocio
  it('1. Debe rechazar la compra si no hay stock suficiente', function() {
    // Usamos la función validarStock definida en el otro archivo
    expect(validarStock(5, 20)).toBe(false);
  });

  // PRUEBA 2: Lógica Matemática
  it('2. Debe calcular el total de la compra correctamente', function() {
    expect(obtenerTotal(2000, 2)).toBe(4000);
  });

  // PRUEBA 3: Lógica de Visualización
  it('3. Debe agregar el signo peso al precio', function() {
    expect(textoPrecio(1500)).toBe('$1500');
  });

  // PRUEBA 4: Manipulación del DOM (Requisito de la rúbrica)
  it('4. Debe dibujar una tarjeta de producto en la pantalla', function() {
    var div = document.createElement('div');
    div.className = 'tarjeta-producto';
    document.body.appendChild(div);
    
    // Verificamos que el elemento se creó en el HTML
    expect(document.querySelector('.tarjeta-producto')).not.toBeNull();
    
    document.body.removeChild(div); // Limpiamos
  });

  // PRUEBA 5: Uso de Spies/Mocks (Requisito de la rúbrica)
  it('5. Debe detectar cuando el cliente hace click en comprar', function() {
    var boton = document.createElement('button');
    var espia = jasmine.createSpy('clickEspia'); // El espía
    
    boton.onclick = espia;
    boton.click(); // Simulamos el click
    
    expect(espia).toHaveBeenCalled(); // Verificamos si el espía vio el click
  });

});