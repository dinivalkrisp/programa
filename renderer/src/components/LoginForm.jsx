// src/components/LoginForm.jsx
import React, { useState } from "react";
import "./LoginForm.css";
import { connectSocket, loginSocket } from "../api/socket";

const LoginForm = ({ onLogin }) => {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const socket = await connectSocket();
      loginSocket(
        { usuario, contrasena },
        (data) => {
          console.log("✅ Login exitoso:", data);
          onLogin(data); // Envía los datos al componente padre (LoginPage)
        },
        (err) => {
          console.error("❌ Error de login:", err);
          setError(err.mensaje || "Usuario o contraseña incorrectos.");
        }
      );
    } catch (err) {
      console.error("❌ Error conectando con servidor:", err);
      setError("No se pudo conectar con el servidor.");
    }
  };

  return (
    <form className="loginform-form" onSubmit={handleSubmit}>
      <input
        className="loginform-input"
        type="text"
        placeholder="Usuario"
        value={usuario}
        autoFocus
        onChange={(e) => setUsuario(e.target.value)}
        required
      />
      <div className="loginform-password-group">
        <input
          className="loginform-input"
          type={showPassword ? "text" : "password"}
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />
        <button
          type="button"
          className="loginform-show-password"
          onClick={() => setShowPassword((v) => !v)}
          tabIndex={-1}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>
      {error && <div className="loginform-error">{error}</div>}
      <button className="loginform-btn" type="submit">
        Ingresar
      </button>
    </form>
  );
};

export default LoginForm;
