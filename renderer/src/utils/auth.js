// Helper functions for user authentication and roles

export function getRole(user) {
  return (user?.rol || user?.role || "").toLowerCase();
}

export function isAdmin(user) {
  return getRole(user) === "admin";
}

export function isSupervisor(user) {
  return getRole(user) === "supervisor";
}

export function isSales(user) {
  return getRole(user) === "ventas";
}

export function isService(user) {
  return getRole(user) === "servicio";
}