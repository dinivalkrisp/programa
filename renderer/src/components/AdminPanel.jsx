// src/components/AdminPanel.jsx
import React, { useState, useEffect } from "react";
import "./AdminPanel.css";
import {
  createUser,
  fetchUserList,
  connectSocket,
  deleteUser,
  updateUser,
} from "../api/socket";

const emptyForm = {
  username: "",
  password: "",
  nombre: "",
  department: "",
  extension: "",
  role: "servicio",
};

const roles = ["admin", "supervisor", "ventas", "servicio"];

const AdminPanel = () => {
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [feedback, setFeedback] = useState("");

  // --- Conexión inicial al socket ---
  useEffect(() => {
    connectSocket()
      .then(() => {
        console.log("✅ Socket listo en AdminPanel");
        cargarUsuarios();
      })
      .catch((err) => {
        console.error("❌ No se pudo conectar al servidor:", err.message);
        setFeedback("Error de conexión con el servidor.");
      });
  }, []);

  // --- Cargar usuarios desde el servidor ---
  const cargarUsuarios = async () => {
    const lista = await fetchUserList(true);
    setUsuarios(lista);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (u) => {
    setForm({
      username: u.username,
      password: "",
      nombre: u.nombre,
      department: u.department,
      extension: u.extension,
      role: u.rol || u.role || "servicio",
    });
    setEditing(u.username);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditing(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.username || !form.nombre || (!editing && !form.password)) return;

    if (editing) {
      const ok = await updateUser(editing, form);
      setFeedback(ok ? "✅ Usuario actualizado." : "❌ Error al actualizar.");
    } else {
      const ok = await createUser(form);
      setFeedback(ok ? "✅ Usuario creado." : "❌ Error al crear usuario.");
    }

    setForm(emptyForm);
    setEditing(null);
    setTimeout(() => setFeedback(""), 3000);
    cargarUsuarios();
  };

  const handleDelete = async (username) => {
    if (!window.confirm(`¿Eliminar usuario ${username}?`)) return;
    const ok = await deleteUser(username);
    setFeedback(ok ? "✅ Usuario eliminado." : "❌ Error al eliminar usuario.");
    setTimeout(() => setFeedback(""), 3000);
    cargarUsuarios();
  };

  return (
    <div className="adminpanel-root">
      <section className="adminpanel-form-section">
        <h3>{editing ? "Editar Usuario" : "Crear Nuevo Usuario"}</h3>
        <form className="adminpanel-form" onSubmit={handleSave}>
          <input
            name="username"
            type="text"
            placeholder="Usuario"
            value={form.username}
            onChange={handleChange}
            disabled={!!editing}
            required
          />
          <input
            name="password"
            type="password"
            placeholder={editing ? "Nueva contraseña (opcional)" : "Contraseña"}
            value={form.password}
            onChange={handleChange}
            minLength={editing ? 0 : 3}
            required={!editing}
          />
          <input
            name="nombre"
            type="text"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={handleChange}
            required
          />
          <input
            name="department"
            type="text"
            placeholder="Departamento"
            value={form.department}
            onChange={handleChange}
          />
          <input
            name="extension"
            type="text"
            placeholder="Extensión"
            value={form.extension}
            onChange={handleChange}
          />
          <select name="role" value={form.role} onChange={handleChange}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </option>
            ))}
          </select>
          <div className="adminpanel-form-btns">
            <button type="submit">{editing ? "Actualizar" : "Crear"}</button>
            {editing && (
              <button type="button" className="cancel" onClick={handleCancel}>
                Cancelar
              </button>
            )}
          </div>
        </form>
        {feedback && <div className="adminpanel-feedback">{feedback}</div>}
      </section>

      <section className="adminpanel-users-section">
        <h3>Usuarios Creados</h3>
        <div className="adminpanel-users-list">
          {usuarios.length === 0 && (
            <div className="adminpanel-users-vacio">
              No hay usuarios registrados.
            </div>
          )}
          {usuarios.map((u) => (
            <div key={u.username} className="adminpanel-user-row">
              <div>
                <b>{u.nombre}</b> ({u.username}){" "}
                <span className="adminpanel-user-rol">[{u.rol || u.role}]</span>
                {u.extension ? <> - Ext: {u.extension}</> : ""}
              </div>
              <div className="adminpanel-user-actions">
                <button onClick={() => handleEdit(u)}>Editar</button>
                <button
                  className="delete"
                  onClick={() => handleDelete(u.username)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
