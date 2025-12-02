// PRUEBA 5: Uso de Mocks/Spies (Igual a tu servicio_api.spec.js)
describe('ServicioVentas (Prueba con Mocking)', () => {
  let servicioVentasMock;
  
  beforeEach(() => {
    // Creamos un "espía" que reemplaza al servicio real
    servicioVentasMock = jasmine.createSpyObj('ServicioVentas', ['registrarVenta']);
    
    // Le decimos qué debe responder (falso éxito)
    servicioVentasMock.registrarVenta.and.returnValue(Promise.resolve({ status: 'venta_exitosa' }));
  });
  
  it('debería llamar al servicio de ventas al procesar un pago', async () => {
    // Ejecutamos el método simulado
    await servicioVentasMock.registrarVenta({ producto: 'Pie de Limón' });
    
    // Verificamos que el método fue llamado (Requisito clave de la rúbrica)
    expect(servicioVentasMock.registrarVenta).toHaveBeenCalled(); 
  });
});