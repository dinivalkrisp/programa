import React, { useState, useEffect } from "react";
import "./SupervisorPage.css";
import { sendValidation, onValidationAccepted, fetchUserList, disconnectSocket } from "../api/socket";
import logo from "../assets/LOGO_blanco-KM.png";

const SupervisorPage = ({ user, onLogout }) => {
  const [kmIndicaciones, setKmIndicaciones] = useState("");
  const [urlCrm, setUrlCrm] = useState("");
  const [feedback, setFeedback] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    onValidationAccepted((data) => {
      setWaiting(false);
      setFeedback(
        `✅ ${data.nombre} (Ext: ${data.extension}) aceptó la validación.`
      );
      setTimeout(() => setFeedback(""), 6000);
    });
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

  const handleVerUsuarios = async () => {
    setShowUsers(!showUsers);
    if (!showUsers) {
      const result = await fetchUserList();
      // Ordena: libres primero, luego ocupados
      result.sort((a, b) => {
        if (a.estado === b.estado) return 0;
        if (a.estado === "Libre") return -1;
        return 1;
      });
      setUsuarios(result);
    }
  };

  return (
    <div className="supervisor-root">
      <header className="supervisor-header">
        <img src={logo} alt="Logo" className="supervisor-logo" />
        <h2>Panel Supervisor</h2>
        <div className="supervisor-user">
          {user.nombre} <span className="supervisor-role">(Supervisor)</span>
          <button className="supervisor-logout" onClick={onLogout} title="Cerrar sesión">
            Salir
          </button>
        </div>
      </header>
      <main className="supervisor-main">
        <div className="supervisor-card">
          <div className="supervisor-field">
            <div className="supervisor-label">KM: INDICACIONES</div>
            <textarea
              className="supervisor-input"
              value={kmIndicaciones}
              onChange={(e) => setKmIndicaciones(e.target.value)}
              placeholder="Describe la validación, instrucciones, etc."
              rows={3}
              disabled={waiting}
              style={{ textAlign: "center" }}
              maxLength={220}
            />
          </div>
          <div className="supervisor-field">
            <div className="supervisor-label">URL CRM</div>
            <input
              className="supervisor-input"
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
            className="supervisor-send"
            onClick={handleEnviar}
            disabled={waiting}
          >
            Enviar Validación
          </button>
          <button
            className="supervisor-users"
            onClick={handleVerUsuarios}
            style={{ marginTop: "0.7rem" }}
          >
            {showUsers ? "Ocultar Usuarios" : "Ver Usuarios"}
          </button>
          {feedback && (
            <div className="supervisor-feedback">{feedback}</div>
          )}
        </div>
        {showUsers && (
          <div className="supervisor-users-list">
            <h3>Usuarios de Servicio</h3>
            {usuarios.length === 0 && (
              <div className="supervisor-users-item vacio">
                No hay usuarios de servicio conectados.
              </div>
            )}
            {usuarios.map((u) => (
              <div
                key={u.username}
                className={
                  "supervisor-users-item " +
                  (u.estado === "Libre" ? "libre" : "ocupado")
                }
              >
                <b>{u.nombre}</b> (Ext: {u.extension}) -{" "}
                <span>{u.estado}</span>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SupervisorPage;