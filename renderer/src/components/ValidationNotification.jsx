import React from "react";
import "./ValidationNotification.css";

const ValidationNotification = ({
  validation,
  onAccept,
  onClose,
  showAccept = true,
}) => {
  if (!validation) return null;

  return (
    <div className="validation-notification-overlay">
      <div className="validation-notification-box">
        <button
          className="validation-notification-close"
          onClick={onClose}
          title="Cerrar"
        >
          ✖
        </button>
        <div className="validation-notification-remitente">
          <b>{validation.nombre || validation.remitente}</b>
          {validation.extension && (
            <span className="validation-notification-ext">
              {" "}
              (Ext: {validation.extension})
            </span>
          )}
        </div>
        <div className="validation-notification-msg">
          {validation.mensaje}
        </div>
        {validation.url && (
          <a
            className="validation-notification-link"
            href={validation.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {validation.url}
          </a>
        )}
        {showAccept && (
          <button
            className="validation-notification-accept"
            onClick={() => onAccept(validation)}
          >
            Aceptar Validación
          </button>
        )}
      </div>
    </div>
  );
};

export default ValidationNotification;