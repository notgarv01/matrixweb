"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type BrandPaletteMode = "logo" | "classic";

export const LOGO_BRAND_SWATCHES = {
  gold: "#F9AB19",
  red: "#F52029",
  crimson: "#EC1D3D",
  crimsonAaLight: "#D11933",
  cyan: "#2AA4DD",
  cyanBright: "#30BBFB",
  cyanAaLight: "#007CB8",
} as const;

const STORAGE_KEY = "matrix-brand-palette";

let memoryPalette: BrandPaletteMode = "logo";
const listeners = new Set<() => void>();

function applyDomAttribute(mode: BrandPaletteMode) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-brand-palette", mode);
  }
}

function setPaletteStore(next: BrandPaletteMode, persist = true) {
  memoryPalette = next;
  applyDomAttribute(next);
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): BrandPaletteMode {
  return memoryPalette;
}

function getServerSnapshot(): BrandPaletteMode {
  return "logo";
}

interface BrandPaletteContextValue {
  mode: BrandPaletteMode;
  setMode: (next: BrandPaletteMode) => void;
  toggleMode: () => void;
}

const BrandPaletteContext = createContext<BrandPaletteContextValue>({
  mode: "logo",
  setMode: () => {},
  toggleMode: () => {},
});

export function BrandPaletteProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    let initial: BrandPaletteMode = "logo";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "classic" || saved === "logo") {
        initial = saved;
      }
    } catch {
      // Ignore storage access errors
    }
    setPaletteStore(initial, false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === "logo" || e.newValue === "classic")) {
        setPaletteStore(e.newValue, false);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setMode = useCallback((next: BrandPaletteMode) => {
    setPaletteStore(next, true);
  }, []);

  const toggleMode = useCallback(() => {
    setPaletteStore(memoryPalette === "logo" ? "classic" : "logo", true);
  }, []);

  return (
    <BrandPaletteContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </BrandPaletteContext.Provider>
  );
}

export function useBrandPalette() {
  return useContext(BrandPaletteContext);
}
