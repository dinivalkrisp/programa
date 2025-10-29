import React from "react";
import "./SupervisorPanel.css";

const SupervisorPanel = ({
  onSend,
  waiting,
  feedback,
  initialIndicaciones = "",
  initialUrl = "",
  showUsers,
  onToggleUsers,
  usuarios = [],
  usuario = "",
  nombre = "",
  extension = ""
}) => {
  const [kmIndicaciones, setKmIndicaciones] = React.useState(initialIndicaciones);
  const [urlCrm, setUrlCrm] = React.useState(initialUrl);

  const handleEnviar = () => {
    if (!kmIndicaciones.trim() || !urlCrm.trim()) return;
    onSend({
      mensaje: kmIndicaciones,
      url: urlCrm,
      usuario,
      nombre,
      extension
    });
    setKmIndicaciones("");
    setUrlCrm("");
  };

  return (
    <div className="supervisorpanel-root">
      <div className="supervisorpanel-card">
        <div className="supervisorpanel-field">
          <div className="supervisorpanel-label">KM: INDICACIONES</div>
          <textarea
            className="supervisorpanel-input"
            value={kmIndicaciones}
            onChange={(e) => setKmIndicaciones(e.target.value)}
            placeholder="Describe la validación, instrucciones, etc."
            rows={3}
            disabled={waiting}
            style={{ textAlign: "center" }}
            maxLength={220}
          />
        </div>
        <div className="supervisorpanel-field">
          <div className="supervisorpanel-label">URL CRM</div>
          <input
            className="supervisorpanel-input"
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
          className="supervisorpanel-send"
          onClick={handleEnviar}
          disabled={waiting}
        >
          Enviar Validación
        </button>
        <button
          className="supervisorpanel-users"
          onClick={onToggleUsers}
          style={{ marginTop: "0.7rem" }}
        >
          {showUsers ? "Ocultar Usuarios" : "Ver Usuarios"}
        </button>
        {feedback && (
          <div className="supervisorpanel-feedback">{feedback}</div>
        )}
      </div>
      {showUsers && (
        <div className="supervisorpanel-users-list">
          <h3>Usuarios de Servicio</h3>
          {usuarios.length === 0 && (
            <div className="supervisorpanel-users-item vacio">
              No hay usuarios de servicio conectados.
            </div>
          )}
          {usuarios.map((u) => (
            <div
              key={u.username}
              className={
                "supervisorpanel-users-item " +
                (u.estado === "Libre" ? "libre" : "ocupado")
              }
            >
              <b>{u.nombre}</b> (Ext: {u.extension}) -{" "}
              <span>{u.estado}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SupervisorPanel;