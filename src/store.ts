import { create } from 'zustand';
import type { City } from './types';

interface AppState {
  currentCity: City | null;
  savedCities: City[];
  activeTab: string;
  setCurrentCity: (city: City | null) => void;
  setSavedCities: (cities: City[]) => void;
  setActiveTab: (tab: string) => void;
  addSavedCity: (city: City) => void;
  removeSavedCity: (cityId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  currentCity: null,
  savedCities: [],
  activeTab: 'overview',
  setCurrentCity: (city) => set({ currentCity: city }),
  setSavedCities: (cities) => set({ savedCities: cities }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  addSavedCity: (city) => set((state) => ({
    savedCities: [...state.savedCities, city]
  })),
  removeSavedCity: (cityId) => set((state) => ({
    savedCities: state.savedCities.filter(c => c.id !== cityId),
    currentCity: state.currentCity?.id === cityId ? null : state.currentCity
  })),
}));
