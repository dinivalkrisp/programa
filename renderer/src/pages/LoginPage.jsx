import React, { useState } from "react";
import "./LoginPage.css";
import logo from "../assets/LOGO_blanco-KM.png";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 🔗 Cambia la IP por la del servidor real donde corre Flask
      const response = await fetch("http://192.168.1.50:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario: username, contrasena: password }),
      });

      const data = await response.json();

      if (data.success) {
        // ✅ Login correcto
        localStorage.setItem("usuario", username);
        window.location.href = "/dashboard"; // o donde desees redirigir
      } else {
        setError("Usuario o contraseña incorrectos");
      }
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="Logo" className="login-logo" />
        <h2 className="login-title">Bienvenido a Estado SIP</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            autoFocus
            onChange={(e) => setUsername(e.target.value)}
            className="login-input"
          />
          <div className="login-password-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
            <button
              type="button"
              className="login-show-password"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-btn">
            Ingresar
          </button>
        </form>
        <footer className="login-footer">
          <span>© {new Date().getFullYear()} Estado SIP</span>
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;
