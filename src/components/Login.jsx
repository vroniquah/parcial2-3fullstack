import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const iniciarSesion = async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    try {
      // Hacemos la petición a tu Spring Boot
      const respuesta = await fetch('http://localhost:8080/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }) // Enviamos los datos
      });

      if (respuesta.ok) {
        // Si la respuesta es exitosa (hay usuario)
        const usuario = await respuesta.json();
        
        // Verificamos si vino contenido (porque tu backend devuelve null si falla)
        if (usuario) {
          alert("¡Bienvenido " + usuario.email + "!");
          if (props.onLoginSuccess) props.onLoginSuccess(usuario);
          // Guardamos al usuario en el navegador para no perder la sesión
          localStorage.setItem('usuario_activo', JSON.stringify(usuario));
          
          // Opcional: Redirigir a la página de productos
          // window.location.href = "/productos"; 
        } else {
          alert("Credenciales incorrectas (Usuario null)");
        }
      } else {
        alert("Error de conexión con el servidor");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("El servidor no responde. ¿Está corriendo Spring Boot?");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4" style={{ maxWidth: '400px', margin: 'auto' }}>
        <h3 className="text-center">Iniciar Sesión</h3>
        <form onSubmit={iniciarSesion}>
          <div className="mb-3">
            <label>Email:</label>
            <input 
              type="email" 
              className="form-control" 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
          </div>
          <div className="mb-3">
            <label>Contraseña:</label>
            <input 
              type="password" 
              className="form-control" 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Ingresar</button>
        </form>
      </div>
    </div>
  );
};

export default Login;