import React, { useState } from "react";
import "./LoginForm.css";

const LoginForm = ({ onLogin, error }) => {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ usuario, contrasena }); // <-- CAMBIO CLAVE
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
      />
      <div className="loginform-password-group">
        <input
          className="loginform-input"
          type={showPassword ? "text" : "password"}
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
        <button
          type="button"
          className="loginform-show-password"
          onClick={() => setShowPassword(v => !v)}
          tabIndex={-1}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>
      {error && <div className="loginform-error">{error}</div>}
      <button className="loginform-btn" type="submit">Ingresar</button>
    </form>
  );
};

export default LoginForm;