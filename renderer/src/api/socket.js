// src/api/socket.js
import { io } from "socket.io-client";

// Dirección del servidor Flask
const SOCKET_URL = "http://192.168.10.223:3001";

let socket = null;

export function connectSocket() {
  return new Promise((resolve, reject) => {
    if (socket && socket.connected) return resolve(socket);

    socket = io(SOCKET_URL, {
      transports: ["websocket"],   // conexión directa por websocket
      reconnection: true,          // permite reconexión automática
      reconnectionAttempts: 5,     // intenta 5 veces antes de fallar
      reconnectionDelay: 1000,     // espera 1 seg entre intentos
      timeout: 5000,               // 5 seg máximo para conectar
    });

    socket.on("connect", () => {
      console.log("✅ Conectado al servidor Socket.IO:", SOCKET_URL);
      resolve(socket);
    });

    socket.on("disconnect", () => {
      console.warn("⚠️ Desconectado del servidor Socket.IO");
    });

    socket.on("connect_error", (err) => {
      console.error("❌ Error de conexión Socket.IO:", err.message);
      reject(err);
    });
  });
}

export function disconnectSocket() {
  if (socket) socket.disconnect();
  socket = null;
}

// --- Login de usuario ---
export function loginSocket(credentials, successCb, errorCb) {
  if (!socket || !socket.connected) return errorCb({ mensaje: "Sin conexión" });
  socket.emit("registrar_agente", credentials);
  socket.once("registro_exitoso", successCb);
  socket.once("registro_error", errorCb);
}

// --- Envío y escucha de validaciones ---
export function sendValidation(data, successCb, errorCb) {
  if (!socket || !socket.connected) return errorCb({ mensaje: "Sin conexión" });
  socket.emit("enviar_validacion", data);
  if (successCb) setTimeout(successCb, 400);
}

export function listenValidations(cb) {
  if (!socket) return;
  const handler = (data) => cb(data);
  socket.on("nueva_validacion", handler);
  return () => socket.off("nueva_validacion", handler);
}

// --- Estado del agente ---
export function setAgentStatus(username, estado) {
  if (!socket || !socket.connected) return;
  socket.emit("actualizar_estado", { usuario: username, estado });
}

// --- Validaciones aceptadas ---
export function onValidationAccepted(cb) {
  if (!socket) return;
  const handler = (data) => cb(data);
  socket.on("validacion_aceptada", handler);
  return () => socket.off("validacion_aceptada", handler);
}

export function acceptValidation(data) {
  if (!socket || !socket.connected) return;
  socket.emit("validacion_aceptada", data);
}

// --- Usuarios conectados ---
export async function fetchUserList(all = false) {
  return new Promise((resolve) => {
    if (!socket || !socket.connected) return resolve([]);
    socket.emit("solicitar_conectados");
    socket.once("usuarios_conectados", (users) => {
      if (all) resolve(users || []);
      else resolve((users || []).filter((u) => (u.rol || "").toLowerCase() === "servicio"));
    });
  });
}

// --- CRUD de usuarios ---
export async function createUser(data) {
  return new Promise((resolve) => {
    if (!socket || !socket.connected) return resolve(false);
    socket.emit("crear_usuario", data);
    socket.once("crear_usuario_result", (res) => resolve(res.ok));
  });
}

export async function updateUser(username, data) {
  return false;
}

export async function deleteUser(username) {
  return false;
}

export function offSocket(event, handler) {
  if (!socket) return;
  socket.off(event, handler);
}
