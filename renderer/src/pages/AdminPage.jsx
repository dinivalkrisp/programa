import React, { useState, useEffect } from "react";
import "./AdminPage.css";
import { fetchUserList, createUser, updateUser, deleteUser, disconnectSocket } from "../api/socket";
import logo from "../assets/LOGO_blanco-KM.png";

const emptyForm = {
  username: "",
  password: "",
  nombre: "",
  department: "",
  extension: "",
  role: "servicio",
};

const roles = ["admin", "supervisor", "ventas", "servicio"];

const AdminPage = ({ user, onLogout }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    loadUsuarios();
    return () => disconnectSocket();
  }, []);

  const loadUsuarios = async () => {
    const users = await fetchUserList(true);
    setUsuarios(users);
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
    setFeedback("");
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditing(null);
    setFeedback("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.username || !form.nombre || (!editing && !form.password)) {
      setFeedback("Completa los campos obligatorios.");
      return;
    }
    if (editing) {
      // Actualizar
      const ok = await updateUser(editing, form);
      setFeedback(ok ? "Usuario actualizado" : "Error al actualizar");
    } else {
      // Crear
      const ok = await createUser(form);
      setFeedback(ok ? "Usuario creado" : "Error al crear usuario");
    }
    setForm(emptyForm);
    setEditing(null);
    loadUsuarios();
    setTimeout(() => setFeedback(""), 3500);
  };

  const handleDelete = async (username) => {
    if (!window.confirm(`¿Eliminar usuario ${username}?`)) return;
    const ok = await deleteUser(username);
    setFeedback(ok ? "Usuario eliminado" : "Error al eliminar");
    loadUsuarios();
    setTimeout(() => setFeedback(""), 3500);
  };

  return (
    <div className="admin-root">
      <header className="admin-header">
        <img src={logo} alt="Logo" className="admin-logo" />
        <h2>Panel Administrador</h2>
        <div className="admin-user">
          {user.nombre} <span className="admin-role">(Administrador)</span>
          <button className="admin-logout" onClick={onLogout} title="Cerrar sesión">
            Salir
          </button>
        </div>
      </header>
      <main className="admin-main">
        <section className="admin-form-section">
          <h3>{editing ? "Editar Usuario" : "Crear Nuevo Usuario"}</h3>
          <form className="admin-form" onSubmit={handleSave}>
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
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
            <div className="admin-form-btns">
              <button type="submit">{editing ? "Actualizar" : "Crear"}</button>
              {editing && (
                <button type="button" className="cancel" onClick={handleCancel}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
          {feedback && <div className="admin-feedback">{feedback}</div>}
        </section>
        <section className="admin-users-section">
          <h3>Usuarios Creados</h3>
          <div className="admin-users-list">
            {usuarios.length === 0 && (
              <div className="admin-users-vacio">No hay usuarios registrados.</div>
            )}
            {usuarios.map((u) => (
              <div key={u.username} className="admin-user-row">
                <div>
                  <b>{u.nombre}</b> ({u.username}) <span className="admin-user-rol">[{u.rol || u.role}]</span>
                  {u.extension ? <> - Ext: {u.extension}</> : ""}
                </div>
                <div className="admin-user-actions">
                  <button onClick={() => handleEdit(u)}>Editar</button>
                  <button className="delete" onClick={() => handleDelete(u.username)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminPage;