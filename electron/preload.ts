import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  saveCity: (cityData: any) => ipcRenderer.invoke('save-city', cityData),
  loadCities: () => ipcRenderer.invoke('load-cities'),
  deleteCity: (cityId: string) => ipcRenderer.invoke('delete-city', cityId),
});
