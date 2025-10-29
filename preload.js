const { contextBridge } = require('electron');

// Safe API exposure for Electron/React communication
contextBridge.exposeInMainWorld('electronAPI', {
  saveCredentials: (creds) => {
    window.localStorage.setItem('estadoSIPCredentials', JSON.stringify(creds));
  },
  loadCredentials: () => {
    try {
      return JSON.parse(window.localStorage.getItem('estadoSIPCredentials')) || null;
    } catch {
      return null;
    }
  },
  clearCredentials: () => {
    window.localStorage.removeItem('estadoSIPCredentials');
  }
  // Add more safe APIs if needed
});