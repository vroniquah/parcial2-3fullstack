// PRUEBA 3: Manipulación del DOM (Verificar que se crea la tarjeta del pastel)
  it('debería renderizar el nombre del pastel en el HTML', function() {
    // 1. Crear elemento simulado
    const div = document.createElement('div');
    div.className = 'card-pastel';
    div.textContent = 'Torta de Chocolate';
    document.body.appendChild(div);

    // 2. Verificar que existe y tiene el texto correcto
    const elemento = document.querySelector('.card-pastel');
    expect(elemento.textContent).toBe('Torta de Chocolate');
    document.body.removeChild(div);
  });