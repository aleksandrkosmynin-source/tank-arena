const { contextBridge, ipcRenderer } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');
contextBridge.exposeInMainWorld('tankArenaAssets', {
  sceneUrl: pathToFileURL(path.join(process.resourcesPath, 'scene (22).glb')).href,
  tankUrl: pathToFileURL(path.join(process.resourcesPath, 'Object2684.glb')).href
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
