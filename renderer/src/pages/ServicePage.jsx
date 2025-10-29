import React, { useState, useEffect } from "react";
import "./ServicePage.css";
import { setAgentStatus, listenValidations, acceptValidation, disconnectSocket } from "../api/socket";
import logo from "../assets/LOGO_blanco-KM.png";

const ServicePage = ({ user, onLogout }) => {
  const [status, setStatus] = useState("Libre");
  const [feed, setFeed] = useState([]); // Lista de validaciones recibidas
  const [activeValidation, setActiveValidation] = useState(null);

  useEffect(() => {
    setAgentStatus(user.username, "Libre");
    listenValidations((validation) => {
      if (status === "Libre") {
        // Mostrar la validación como notificación por encima de todo
        setActiveValidation(validation);
      } else {
        setFeed((prev) => [...prev, validation]);
      }
    });
    return () => {
      setAgentStatus(user.username, "Ocupado");
      disconnectSocket();
    };
    // eslint-disable-next-line
  }, [status, user.username]);

  const handleEstado = (estado) => {
    setStatus(estado);
    setAgentStatus(user.username, estado);
  };

  const handleAceptar = () => {
    if (!activeValidation) return;
    acceptValidation({
      ...activeValidation,
      usuario: user.username,
      id: activeValidation.id,
    });
    setActiveValidation(null);
    setStatus("Ocupado");
    setAgentStatus(user.username, "Ocupado");
  };

  const handleCerrarNotificacion = () => {
    setActiveValidation(null);
  };

  return (
    <div className="service-root">
      <header className="service-header">
        <img src={logo} alt="Logo" className="service-logo" />
        <h2>Panel Servicio</h2>
        <div className="service-user">
          {user.nombre} <span className="service-role">(Servicio)</span>
          <button className="service-logout" onClick={onLogout} title="Cerrar sesión">
            Salir
          </button>
        </div>
      </header>
      <main className="service-main">
        <div className="service-btns">
          <button
            className={status === "Libre" ? "service-btn active" : "service-btn"}
            onClick={() => handleEstado("Libre")}
          >
            Libre
          </button>
          <button
            className={status === "Ocupado" ? "service-btn active" : "service-btn"}
            onClick={() => handleEstado("Ocupado")}
          >
            Ocupado
          </button>
        </div>
        <div className="service-feed">
          <h3>Feed de Validaciones</h3>
          {feed.length === 0 && <div className="service-feed-item vacio">Sin validaciones pendientes</div>}
          {feed.map((item, i) => (
            <div key={item.id || i} className="service-feed-item">
              <div className="service-feed-label">
                <b>{item.nombre || item.remitente}</b> (Ext: {item.extension})
              </div>
              <div className="service-feed-msg">{item.mensaje}</div>
              {item.url && (
                <a className="service-feed-link" href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.url}
                </a>
              )}
            </div>
          ))}
        </div>
      </main>
      {/* Notificación "por encima de todo" al recibir validación estando Libre */}
      {activeValidation && (
        <div className="service-notification">
          <div className="service-noti-box">
            <span className="service-noti-close" onClick={handleCerrarNotificacion} title="Cerrar">✖</span>
            <div className="service-noti-remitente">
              <b>{activeValidation.nombre || activeValidation.remitente}</b> (Ext: {activeValidation.extension})
            </div>
            <div className="service-noti-msg">{activeValidation.mensaje}</div>
            {activeValidation.url && (
              <a className="service-noti-link" href={activeValidation.url} target="_blank" rel="noopener noreferrer">
                {activeValidation.url}
              </a>
            )}
            <button className="service-noti-aceptar" onClick={handleAceptar}>
              Aceptar Validación
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicePage;