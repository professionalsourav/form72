import { useEffect } from "react";
import {create} from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  dopen: boolean;
  updateOpen: (dopen: boolean) => void;
}

const appStore = persist<AppState>(
  (set) => ({
    dopen: true,
    updateOpen: (dopen: boolean) => set({ dopen }),
  }),
  { name: "my_app_store" }
);


export const useAppStore = create(appStore);


export const useScreenWidth = () => {
  const setDopen = useAppStore((state) => state.updateOpen);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= (50 * window.innerHeight) / 100) {
        setDopen(false);
      } else {
        setDopen(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
};
