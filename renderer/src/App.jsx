import React, { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import SalesPage from "./pages/SalesPage";
import ServicePage from "./pages/ServicePage";
import SupervisorPage from "./pages/SupervisorPage";
import AdminPage from "./pages/AdminPage";
import Loader from "./components/Loader";
import { getRole } from "./utils/auth";
import { saveCredentials, loadCredentials, clearCredentials } from "./utils/storage";
import { connectSocket, disconnectSocket, loginSocket as apiLogin } from "./api/socket";

const loginWithPromise = (credentials) =>
  new Promise((resolve) => {
    apiLogin(
      credentials,
      (user) => resolve({ ok: true, user }),
      (err) => resolve({ ok: false, error: err })
    );
  });

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Loading app or checking session
  const [error, setError] = useState("");

  // On mount: auto-login with saved credentials (if any)
  useEffect(() => {
    const tryAutoLogin = async () => {
      setLoading(true);
      const creds = loadCredentials();
      if (creds && creds.username && creds.password) {
        try {
          await connectSocket();
          const result = await loginWithPromise({ username: creds.username, password: creds.password });
          if (result.ok && result.user) {
            setUser(result.user);
            setError("");
          } else {
            clearCredentials();
            setUser(null);
          }
        } catch (err) {
          setUser(null);
          setError("No se pudo conectar automáticamente.");
        }
      }
      setLoading(false);
    };
    tryAutoLogin();
    // Limpieza: desconectar socket al salir
    return () => disconnectSocket();
  }, []);

  // Login handler
  const handleLogin = async ({ username, password }) => {
    setLoading(true);
    setError("");
    try {
      await connectSocket();
      const result = await loginWithPromise({ username, password });
      if (result.ok && result.user) {
        setUser(result.user);
        saveCredentials({ username, password });
      } else {
        setError("Credenciales incorrectas.");
        setUser(null);
      }
    } catch (e) {
      setError("Error de conexión.");
      setUser(null);
    }
    setLoading(false);
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    clearCredentials();
    disconnectSocket();
  };

  // Decide qué página mostrar según el rol
  const renderPage = () => {
    if (!user) return <LoginPage onLogin={handleLogin} error={error} />;
    const role = getRole(user);
    if (role === "admin")
      return <AdminPage user={user} onLogout={handleLogout} />;
    if (role === "supervisor")
      return <SupervisorPage user={user} onLogout={handleLogout} />;
    if (role === "ventas")
      return <SalesPage user={user} onLogout={handleLogout} />;
    if (role === "servicio")
      return <ServicePage user={user} onLogout={handleLogout} />;
    // Fallback
    return (
      <div style={{ color: "#e10600", margin: "2rem", textAlign: "center" }}>
        No tienes un rol válido asignado.
        <br />
        <button onClick={handleLogout} style={{ marginTop: "1.2rem" }}>
          Salir
        </button>
      </div>
    );
  };

  return (
    <div>
      {loading ? (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Loader text="Cargando aplicación..." />
        </div>
      ) : (
        renderPage()
      )}
    </div>
  );
};

export default App;