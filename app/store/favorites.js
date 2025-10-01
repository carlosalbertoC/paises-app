import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavorites = create(
  persist(
    (set) => ({
      favorites: [],
      addFavorite: (country) => set((state) => ({
        favorites: state.favorites.find(c => c.cca3 === country.cca3)
          ? state.favorites
          : [...state.favorites, country]
      })),
      removeFavorite: (cca3) => set((state) => ({
        favorites: state.favorites.filter(c => c.cca3 !== cca3)
      }))
    }),
    { name: "favorites-storage" } // Persiste en localStorage
  )
);