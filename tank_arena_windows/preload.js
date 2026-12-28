const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tankArenaAssets', {
  loadModel: (name) => ipcRenderer.invoke('tank-arena:load-model', name)
});
contextBridge.exposeInMainWorld('tankArenaUpdates', {
  check: () => ipcRenderer.invoke('tank-arena:check-updates'),
  download: () => ipcRenderer.invoke('tank-arena:download-update'),
  install: () => ipcRenderer.invoke('tank-arena:install-update'),
  onStatus: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on('tank-arena:update-status', listener);
    return () => ipcRenderer.removeListener('tank-arena:update-status', listener);
  }
});
