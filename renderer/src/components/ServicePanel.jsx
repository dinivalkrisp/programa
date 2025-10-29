import React from "react";
import "./ServicePanel.css";

const ServicePanel = ({
  status,
  onStatusChange,
  feed = [],
  onAccept,
  onCloseNotification,
  activeValidation,
}) => {
  return (
    <div className="servicepanel-root">
      <div className="servicepanel-btns">
        <button
          className={status === "Libre" ? "servicepanel-btn active" : "servicepanel-btn"}
          onClick={() => onStatusChange("Libre")}
        >
          Libre
        </button>
        <button
          className={status === "Ocupado" ? "servicepanel-btn active" : "servicepanel-btn"}
          onClick={() => onStatusChange("Ocupado")}
        >
          Ocupado
        </button>
      </div>
      <div className="servicepanel-feed">
        <h3>Feed de Validaciones</h3>
        {feed.length === 0 && <div className="servicepanel-feed-item vacio">Sin validaciones pendientes</div>}
        {feed.map((item, i) => (
          <div key={item.id || i} className="servicepanel-feed-item">
            <div className="servicepanel-feed-label">
              <b>{item.nombre || item.remitente}</b> (Ext: {item.extension})
            </div>
            <div className="servicepanel-feed-msg">{item.mensaje}</div>
            {item.url && (
              <a className="servicepanel-feed-link" href={item.url} target="_blank" rel="noopener noreferrer">
                {item.url}
              </a>
            )}
          </div>
        ))}
      </div>
      {/* Notificación flotante */}
      {activeValidation && (
        <div className="servicepanel-notification">
          <div className="servicepanel-noti-box">
            <span className="servicepanel-noti-close" onClick={onCloseNotification} title="Cerrar">✖</span>
            <div className="servicepanel-noti-remitente">
              <b>{activeValidation.nombre || activeValidation.remitente}</b> (Ext: {activeValidation.extension})
            </div>
            <div className="servicepanel-noti-msg">{activeValidation.mensaje}</div>
            {activeValidation.url && (
              <a className="servicepanel-noti-link" href={activeValidation.url} target="_blank" rel="noopener noreferrer">
                {activeValidation.url}
              </a>
            )}
            <button className="servicepanel-noti-aceptar" onClick={() => onAccept(activeValidation)}>
              Aceptar Validación
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicePanel;