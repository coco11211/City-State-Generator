const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  saveCity: (cityData) => ipcRenderer.invoke('save-city', cityData),
  loadCities: () => ipcRenderer.invoke('load-cities'),
  deleteCity: (cityId) => ipcRenderer.invoke('delete-city', cityId),
});
