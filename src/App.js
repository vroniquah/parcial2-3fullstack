import React, { useState } from 'react';
import Catalogo from './pages/Catalogo';
import Registro from './pages/Registro';
import Carrito from './components/Carrito';
import FormEnvio from './components/FormEnvio';
import './styles/style.css';

function App() {
  const [carrito, setCarrito] = useState([]);
  const [descuento, setDescuento] = useState(0);
  const [beneficio, setBeneficio] = useState('');
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [mostrarRecomendaciones, setMostrarRecomendaciones] = useState(false);

  const agregarAlCarrito = (nombre, precio, mensaje = '') => {
    setCarrito(prev => {
      const existente = prev.find(p => p.nombre === nombre && p.mensaje === mensaje);
      if (existente) {
        return prev.map(p =>
          p.nombre === nombre && p.mensaje === mensaje
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      } else {
        return [...prev, { nombre, precio, cantidad: 1, mensaje }];
      }
    });
  };

  const eliminarDelCarrito = (index) => {
    setCarrito(prev => prev.filter((_, i) => i !== index));
  };

  const cerrarCarrito = (vaciar = false) => {
    if (vaciar) setCarrito([]);
    setMostrarCarrito(false);
  };

  const finalizarCompra = () => {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío 🛒');
      return;
    }

    let total = 0;
    let detalle = '🧾 BOLETA PASTELERÍA MIL SABORES\n\n';

    carrito.forEach((prod) => {
      const precioFinal = prod.precio - (prod.precio * descuento);
      const subtotal = precioFinal * prod.cantidad;
      total += subtotal;
      detalle += `${prod.nombre} x${prod.cantidad} = $${subtotal.toLocaleString('es-CL')}\n`;
      if (prod.mensaje) detalle += `   ➝ Mensaje: "${prod.mensaje}"\n`;
    });

    if (beneficio) detalle += `\nBeneficio aplicado: ${beneficio}\n`;
    detalle += `TOTAL: $${total.toLocaleString('es-CL')}\n`;
    detalle += `N° de orden: ${Math.floor(Math.random() * 100000)}`;

    alert(detalle);
    setCarrito([]);
  };

  const compartir = (red) => {
    const url = encodeURIComponent("https://mi-pasteleria.com/catalogo");
    const texto = encodeURIComponent("Mira estas deliciosas tortas 🍰😍");

    let link = "";
    if (red === "facebook") {
      link = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    } else if (red === "twitter") {
      link = `https://twitter.com/intent/tweet?text=${texto}&url=${url}`;
    } else if (red === "whatsapp") {
      link = `https://wa.me/?text=${texto} ${url}`;
    }

    window.open(link, "_blank");
  };

  const recomendaciones = [
    "Torta de Chocolate con Avellanas",
    "Cheesecake de Frutilla",
    "Brownies Sin Azúcar",
    "Torta Vegana de Zanahoria"
  ];

  return (
    <>
      <section className="hero" id="inicio">
        <h1>🎂 Pastelería Mil Sabores 🎂</h1>
        <p>Celebrando 50 años de dulzura y tradición en Chile</p>
      </section>

      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#registro">Registro</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <button id="abrirCarrito" onClick={() => setMostrarCarrito(true)}>🛒 Ver Carrito</button>

      <section id="educativo" className="seccion">
        <h2>Contenido Educativo y de Comunidad</h2>
        <p>Explora blogs, recetas y consejos elaborados por los estudiantes de gastronomía de Duoc.</p>

        <article className="blog">
          <h3>Receta: Torta de Tres Leches</h3>
          <p>Una receta tradicional con un toque moderno, compartida por nuestros estudiantes de repostería.</p>
          <a href="#">Leer más...</a>
        </article>

        <article className="blog">
          <h3>Consejos de Decoración</h3>
          <p>Ideas prácticas para decorar tus tortas y postres en casa como un profesional.</p>
          <a href="#">Leer más...</a>
        </article>
      </section>

      <section id="info-extra" className="seccion">
        <h2>Información Extra para el Usuario</h2>

        <div className="origen">
          <h3>Origen de los Productos</h3>
          <p>Nuestras recetas provienen de tradiciones familiares y herencias gastronómicas transmitidas de generación en generación.</p>
        </div>

        <div className="recomendaciones">
          <h3>Recomendaciones Personalizadas</h3>
          <button onClick={() => setMostrarRecomendaciones(true)}>Ver Mis Recomendaciones</button>
          {mostrarRecomendaciones && (
            <ul>
              {recomendaciones.map((prod, i) => (
                <li key={i}>👉 {prod}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="comunidad" className="seccion">
        <h2>Impacto Comunitario</h2>
        <p>Al comprar en nuestra pastelería, apoyas directamente a los estudiantes de gastronomía de Duoc y fomentas el desarrollo de la comunidad local.</p>
        <blockquote>“Cada torta comprada es un granito de arena para impulsar el futuro de nuestros estudiantes.”</blockquote>
      </section>

      <Catalogo agregarAlCarrito={agregarAlCarrito} />
      <Registro
        setDescuento={setDescuento}
        setBeneficio={setBeneficio}
        beneficio={beneficio}
        carrito={carrito}
        setCarrito={setCarrito}
      />
      <FormEnvio />

      {mostrarCarrito && (
        <Carrito
          carrito={carrito}
          eliminarDelCarrito={eliminarDelCarrito}
          beneficio={beneficio}
          descuento={descuento}
          cerrarCarrito={cerrarCarrito}
          finalizarCompra={finalizarCompra}
        />
      )}

      <section id="promociones" className="seccion">
        <h2>Promoción de Productos</h2>
        <p>¡Comparte nuestras tortas y promociones en tus redes sociales favoritas!</p>

        <div className="social-buttons">
          <button onClick={() => compartir('facebook')}>Compartir en Facebook</button>
          <button onClick={() => compartir('twitter')}>Compartir en Twitter</button>
          <button onClick={() => compartir('whatsapp')}>Compartir en WhatsApp</button>
        </div>
      </section>

      <footer id="contacto" className="text-center p-4">
        <p>📍 Dirección: Av. Dulzura 123, Santiago, Chile</p>
        <p>📞 Teléfono: +56 2 1234 5678</p>
        <p>📧 Correo: contacto@milSabores.cl</p>
        <p>© 2025 Pastelería Mil Sabores</p>
      </footer>
    </>
  );
}

export default App;