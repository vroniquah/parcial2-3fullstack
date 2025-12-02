function validarStock(stock, cantidad) {
  return stock >= cantidad;
}

function obtenerTotal(precio, cantidad) {
  if (cantidad < 0) return 0;
  return precio * cantidad;
}


function textoPrecio(valor) {
  return '$' + valor;
}