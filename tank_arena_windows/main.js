const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

let mainWindow;
let pendingUpdateLink = false;

function sendUpdateStatus(payload) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('tank-arena:update-status', payload);
  }
}

async function checkForUpdates() {
  if (!app.isPackaged) {
    return { ok: false, message: 'Проверка обновлений доступна в установленной версии игры.' };
  }
  try {
    sendUpdateStatus({ state: 'checking', message: 'Проверяем обновления…' });
    await autoUpdater.checkForUpdates();
    return { ok: true, message: 'Проверка запущена.' };
  } catch (error) {
    const message = error && error.message ? error.message : 'Не удалось проверить обновления.';
    sendUpdateStatus({ state: 'error', message });
    return { ok: false, message };
  }
}

function handleAppLink(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith('tankarena://')) return;
  pendingUpdateLink = true;
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
    checkForUpdates();
    pendingUpdateLink = false;
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    backgroundColor: '#10151c',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.webContents.on('did-finish-load', () => {
    try {
      const equipmentUi = fs.readFileSync(path.join(__dirname, 'equipment-screen.js'), 'utf8');
      mainWindow.webContents.executeJavaScript(equipmentUi).catch(error => {
        console.error('Не удалось открыть экран снаряжения:', error);
      });
    } catch (error) {
      console.error('Не удалось загрузить экран снаряжения:', error);
    }
    try {
      const referenceUi = fs.readFileSync(path.join(__dirname, 'reference-screens.js'), 'utf8');
      mainWindow.webContents.executeJavaScript(referenceUi).catch(error => {
        console.error('Не удалось открыть экраны профиля и магазина:', error);
      });
    } catch (error) {
      console.error('Не удалось загрузить экраны профиля и магазина:', error);
    }
    if (pendingUpdateLink) {
      checkForUpdates();
      pendingUpdateLink = false;
    }
  });
  mainWindow.on('closed', () => { mainWindow = null; });
}

ipcMain.handle('tank-arena:load-model', async (_event, name) => {
  const allowed = {
    scene: 'scene (22).glb',
    tank: 'Object2684.glb'
  };
  const fileName = allowed[name];
  if (!fileName) throw new Error('Запрошена неизвестная 3D-модель.');
  const base = app.isPackaged ? process.resourcesPath : path.join(__dirname, '..');
  const modelPath = path.join(base, fileName);
  const bytes = await fs.promises.readFile(modelPath);
  return new Uint8Array(bytes);
});
ipcMain.handle('tank-arena:check-updates', checkForUpdates);
ipcMain.handle('tank-arena:download-update', async () => {
  try {
    sendUpdateStatus({ state: 'downloading', message: 'Скачиваем обновление…' });
    await autoUpdater.downloadUpdate();
    return { ok: true, message: 'Загрузка обновления началась.' };
  } catch (error) {
    const message = error && error.message ? error.message : 'Не удалось скачать обновление.';
    sendUpdateStatus({ state: 'error', message });
    return { ok: false, message };
  }
});
ipcMain.handle('tank-arena:install-update', () => {
  autoUpdater.quitAndInstall();
  return { ok: true };
});

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;
autoUpdater.on('checking-for-update', () => sendUpdateStatus({ state: 'checking', message: 'Проверяем обновления…' }));
autoUpdater.on('update-available', info => sendUpdateStatus({ state: 'available', message: 'Доступно обновление ' + (info.version || '') + '. Нажми «Скачать обновление».' }));
autoUpdater.on('update-not-available', () => sendUpdateStatus({ state: 'latest', message: 'У тебя установлена последняя версия.' }));
autoUpdater.on('download-progress', progress => sendUpdateStatus({ state: 'downloading', message: 'Скачивание: ' + Math.round(progress.percent || 0) + '%' }));
autoUpdater.on('update-downloaded', info => sendUpdateStatus({ state: 'downloaded', message: 'Обновление ' + (info.version || '') + ' готово. Перезапусти игру для установки.' }));
autoUpdater.on('error', error => sendUpdateStatus({ state: 'error', message: 'Ошибка обновления: ' + (error && error.message ? error.message : 'неизвестная ошибка') }));

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', (_event, argv) => {
    const link = argv.find(arg => arg.startsWith('tankarena://'));
    if (link) handleAppLink(link);
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    app.setAsDefaultProtocolClient('tankarena');
    const link = process.argv.find(arg => arg.startsWith('tankarena://'));
    createWindow();
    if (link) pendingUpdateLink = true;
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('open-url', (event, url) => {
  event.preventDefault();
  handleAppLink(url);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
