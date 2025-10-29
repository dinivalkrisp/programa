import React from "react";
import "./UserList.css";

const UserList = ({ users, title = "Usuarios", highlight = true }) => {
  if (!users || users.length === 0) {
    return (
      <div className="userlist">
        <h3>{title}</h3>
        <div className="userlist-empty">No hay usuarios para mostrar.</div>
      </div>
    );
  }

  // Ordena: libres primero, luego ocupados, luego otros
  const orden = { libre: 0, ocupado: 1 };
  const ordenados = users.slice().sort((a, b) => {
    const ea = (a.estado || "").toLowerCase();
    const eb = (b.estado || "").toLowerCase();
    return (orden[ea] ?? 2) - (orden[eb] ?? 2);
  });

  return (
    <div className="userlist">
      <h3>{title}</h3>
      <div className="userlist-list">
        {ordenados.map((u) => (
          <div
            className={
              "userlist-item " +
              ((u.estado || "").toLowerCase() === "libre"
                ? "libre"
                : (u.estado || "").toLowerCase() === "ocupado"
                ? "ocupado"
                : "")
            }
            key={u.username}
          >
            <span className="userlist-nombre">
              {u.nombre}{" "}
              <span className="userlist-user">
                ({u.username}){u.extension ? <> - Ext: {u.extension}</> : ""}
              </span>
            </span>
            <span className="userlist-rol">[{u.rol || u.role}]</span>
            <span className="userlist-estado">{u.estado}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;