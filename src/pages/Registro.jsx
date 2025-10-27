import React from 'react';
import '../styles/style.css';

function Registro({ setDescuento, setBeneficio, beneficio, carrito, setCarrito }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const edad = parseInt(e.target.edad.value);
    const codigo = e.target.codigo.value.trim();
    const correo = e.target.correo.value.trim();

    let nuevoDescuento = 0;
    let nuevoBeneficio = "";

    if (codigo.toUpperCase() === "FELICES50") {
      nuevoDescuento = 0.10;
      nuevoBeneficio = "Tienes un 10% de descuento de por vida 🥳";
    } else if (edad >= 50) {
      nuevoDescuento = 0.50;
      nuevoBeneficio = "Tienes un 50% de descuento en todos los productos 🎉";
    } else if (correo.endsWith("@duocuc.cl")) {
      nuevoDescuento = 0;
      nuevoBeneficio = "En tu cumpleaños recibirás una torta gratis 🎂";
    } else {
      nuevoDescuento = 0;
      nuevoBeneficio = "Disfruta nuestras promociones especiales.";
    }

    setDescuento(nuevoDescuento);
    setBeneficio(nuevoBeneficio);

    // Recalcular precios si ya hay productos en el carrito
    if (carrito.length > 0) {
      const actualizado = carrito.map(prod => ({
        ...prod,
        precioFinal: prod.precio - (prod.precio * nuevoDescuento)
      }));
      setCarrito(actualizado);
    }
  };

  return (
    <section className="registro" id="registro">
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre:</label>
        <input type="text" name="nombre" required />

        <label>Correo:</label>
        <input type="email" name="correo" required />

        <label>Edad:</label>
        <input type="number" name="edad" min="1" required />

        <label>Código Promocional:</label>
        <input type="text" name="codigo" />

        <button type="submit">Registrarse</button>
      </form>
      <p id="beneficio">{beneficio}</p>
    </section>
  );
}

export default Registro;