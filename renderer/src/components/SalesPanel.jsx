import React, { useState } from "react";
import "./SalesPanel.css";

const SalesPanel = ({
  onSend,
  waiting,
  feedback,
  initialIndicaciones = "",
  initialUrl = "",
  usuario = "",
  nombre = "",
  extension = "",
}) => {
  const [kmIndicaciones, setKmIndicaciones] = useState(initialIndicaciones);
  const [urlCrm, setUrlCrm] = useState(initialUrl);

  const handleEnviar = () => {
    if (!kmIndicaciones.trim() || !urlCrm.trim()) return;
    onSend({
      mensaje: kmIndicaciones,
      url: urlCrm,
      usuario,
      nombre,
      extension,
    });
    setKmIndicaciones("");
    setUrlCrm("");
  };

  return (
    <div className="salespanel-card">
      <div className="salespanel-field">
        <div className="salespanel-label">KM: INDICACIONES</div>
        <textarea
          className="salespanel-input"
          value={kmIndicaciones}
          onChange={(e) => setKmIndicaciones(e.target.value)}
          placeholder="Describe la validación, instrucciones, etc."
          rows={3}
          disabled={waiting}
          style={{ textAlign: "center" }}
          maxLength={220}
        />
      </div>
      <div className="salespanel-field">
        <div className="salespanel-label">URL CRM</div>
        <input
          className="salespanel-input"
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
        className="salespanel-send"
        onClick={handleEnviar}
        disabled={waiting}
      >
        Enviar Validación
      </button>
      {feedback && (
        <div className="salespanel-feedback">{feedback}</div>
      )}
    </div>
  );
};

export default SalesPanel;