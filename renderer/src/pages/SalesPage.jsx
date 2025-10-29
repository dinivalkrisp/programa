import React, { useState, useEffect } from "react";
import "./SalesPage.css";
import { sendValidation, onValidationAccepted, disconnectSocket } from "../api/socket";
import logo from "../assets/LOGO_blanco-KM.png";

const SalesPage = ({ user, onLogout }) => {
  const [kmIndicaciones, setKmIndicaciones] = useState("");
  const [urlCrm, setUrlCrm] = useState("");
  const [feedback, setFeedback] = useState("");
  const [waiting, setWaiting] = useState(false);

  // Escucha cuando una validación es aceptada por un agente de servicio
  useEffect(() => {
    onValidationAccepted((data) => {
      setWaiting(false);
      setFeedback(
        `✅ ${data.nombre} (Ext: ${data.extension}) aceptó tu validación.`
      );
      setTimeout(() => setFeedback(""), 6000);
    });
    // Limpieza
    return () => disconnectSocket();
  }, []);

  const handleEnviar = () => {
    if (!kmIndicaciones.trim() || !urlCrm.trim()) {
      setFeedback("Completa ambos campos antes de enviar.");
      return;
    }
    setWaiting(true);
    setFeedback("Enviando validación...");
    sendValidation(
      {
        mensaje: kmIndicaciones,
        url: urlCrm,
        usuario: user.username,
        nombre: user.nombre,
        extension: user.extension,
      },
      () => {
        setFeedback("Validación enviada. Esperando aceptación...");
        setKmIndicaciones("");
        setUrlCrm("");
      },
      (err) => {
        setFeedback("Error al enviar: " + (err?.mensaje || "Error desconocido"));
        setWaiting(false);
      }
    );
  };

  return (
    <div className="sales-root">
      <header className="sales-header">
        <img src={logo} alt="Logo" className="sales-logo" />
        <h2>Panel Ventas</h2>
        <div className="sales-user">
          {user.nombre} <span className="sales-role">(Ventas)</span>
          <button className="sales-logout" onClick={onLogout} title="Cerrar sesión">
            Salir
          </button>
        </div>
      </header>
      <main className="sales-main">
        <div className="sales-card">
          <div className="sales-field">
            <div className="sales-label">KM: INDICACIONES</div>
            <textarea
              className="sales-input"
              value={kmIndicaciones}
              onChange={(e) => setKmIndicaciones(e.target.value)}
              placeholder="Describe la validación, instrucciones, etc."
              rows={3}
              disabled={waiting}
              style={{ textAlign: "center" }}
              maxLength={220}
            />
          </div>
          <div className="sales-field">
            <div className="sales-label">URL CRM</div>
            <input
              className="sales-input"
              value={urlCrm}
              onChange={(e) => setUrlCrm(e.target.value)}
              placeholder="Pega la URL aquí"
              type="url"
              style={{ textAlign: "center" }}
              disabled={waiting}
              maxLength={300}
            />
          </div>
          <button
            className="sales-send"
            onClick={handleEnviar}
            disabled={waiting}
          >
            Enviar Validación
          </button>
          {feedback && (
            <div className="sales-feedback">{feedback}</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SalesPage;