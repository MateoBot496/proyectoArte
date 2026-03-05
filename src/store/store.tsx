/* eslint-disable prettier/prettier */
import { Art, ArtResponse } from "@/interfaces/art";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ArtStore {
  art: ArtResponse;
  setArt: (newArt: ArtResponse) => void;
}


export const useStore = create<ArtStore>()(
  persist(
    (set) => ({
      art: {
        data: [], // array vacío inicial
        pagination: {
          total: 0,
          limit: 20, // puedes cambiarlo si quieres
          offset: 0,
          total_pages: 0,
          current_page: 1,
        },
      },
      setArt: (newArt:ArtResponse) => set({art: newArt})
    }),
    {
      name: "store", 
    },
  ),
);
