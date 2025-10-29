// Storage helpers for credentials (supports localStorage and electronAPI from preload.js)

const KEY = "estadoSIPCredentials";

export function saveCredentials({ username, password }) {
  if (window.electronAPI?.saveCredentials) {
    window.electronAPI.saveCredentials({ username, password });
    return;
  }
  window.localStorage.setItem(KEY, JSON.stringify({ username, password }));
}

export function loadCredentials() {
  if (window.electronAPI?.loadCredentials) {
    return window.electronAPI.loadCredentials();
  }
  try {
    return JSON.parse(window.localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}

export function clearCredentials() {
  if (window.electronAPI?.clearCredentials) {
    window.electronAPI.clearCredentials();
    return;
  }
  window.localStorage.removeItem(KEY);
}