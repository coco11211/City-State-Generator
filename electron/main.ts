import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 800,
    backgroundColor: '#0a0a0f',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0a0a0f',
      symbolColor: '#ffffff',
      height: 32,
    },
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handlers for file operations
ipcMain.handle('save-city', async (event, cityData) => {
  const userDataPath = app.getPath('userData');
  const savesDir = path.join(userDataPath, 'saves');

  if (!fs.existsSync(savesDir)) {
    fs.mkdirSync(savesDir, { recursive: true });
  }

  const fileName = `city_${cityData.id}_${Date.now()}.json`;
  const filePath = path.join(savesDir, fileName);

  fs.writeFileSync(filePath, JSON.stringify(cityData, null, 2));
  return { success: true, path: filePath, fileName };
});

ipcMain.handle('load-cities', async () => {
  const userDataPath = app.getPath('userData');
  const savesDir = path.join(userDataPath, 'saves');

  if (!fs.existsSync(savesDir)) {
    return [];
  }

  const files = fs.readdirSync(savesDir);
  const cities = files
    .filter(file => file.endsWith('.json'))
    .map(file => {
      const filePath = path.join(savesDir, file);
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    });

  return cities;
});

ipcMain.handle('delete-city', async (event, cityId) => {
  const userDataPath = app.getPath('userData');
  const savesDir = path.join(userDataPath, 'saves');
  const files = fs.readdirSync(savesDir);

  const cityFiles = files.filter(file => file.includes(`city_${cityId}_`));
  cityFiles.forEach(file => {
    fs.unlinkSync(path.join(savesDir, file));
  });

  return { success: true };
});
