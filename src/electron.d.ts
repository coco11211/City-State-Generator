export interface ElectronAPI {
  saveCity: (cityData: any) => Promise<{ success: boolean; path: string; fileName: string }>;
  loadCities: () => Promise<any[]>;
  deleteCity: (cityId: string) => Promise<{ success: boolean }>;
}

declare global {
  interface Window {
    electron?: ElectronAPI;
  }
}
