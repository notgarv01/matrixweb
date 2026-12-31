"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type BrandPaletteMode = "mono" | "logo" | "classic";

export const MONO_BRAND_SWATCHES = {
  black: "#09090B",
  white: "#FFFFFF",
  accentLight: "#2563EB",
  accentDark: "#3B82F6",
} as const;

export const LOGO_BRAND_SWATCHES = {
  gold: "#F9AB19",
  red: "#F52029",
  crimson: "#EC1D3D",
  crimsonAaLight: "#D11933",
  cyan: "#2AA4DD",
  cyanBright: "#30BBFB",
  cyanAaLight: "#007CB8",
} as const;

const STORAGE_KEY = "matrix-brand-palette-v2";

function isPaletteMode(val: string | null): val is BrandPaletteMode {
  return val === "mono" || val === "logo" || val === "classic";
}

let memoryPalette: BrandPaletteMode = "classic";
const listeners = new Set<() => void>();

function applyDomAttribute(mode: BrandPaletteMode) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-brand-palette", mode);
  }
}

function setPaletteStore(next: BrandPaletteMode, persist = true) {
  // Theme toggle temporarily commented out — lock active theme to "classic"
  const activeMode: BrandPaletteMode = next === "classic" ? next : "classic";
  memoryPalette = activeMode;
  applyDomAttribute(activeMode);
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, activeMode);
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
  return "classic";
}

interface BrandPaletteContextValue {
  mode: BrandPaletteMode;
  setMode: (next: BrandPaletteMode) => void;
  toggleMode: () => void;
}

const BrandPaletteContext = createContext<BrandPaletteContextValue>({
  mode: "classic",
  setMode: () => {},
  toggleMode: () => {},
});

export function BrandPaletteProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    /* Theme toggle temporarily commented out — restore saved theme check when re-enabling
    let initial: BrandPaletteMode = "mono";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isPaletteMode(saved)) {
        initial = saved;
      }
    } catch {
      // Ignore storage access errors
    }
    */
    setPaletteStore("classic", false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isPaletteMode(e.newValue)) {
        setPaletteStore("classic", false);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setMode = useCallback((next: BrandPaletteMode) => {
    void next;
    setPaletteStore("classic", true);
  }, []);

  const toggleMode = useCallback(() => {
    /* Theme toggle temporarily commented out:
    const idx = VALID_MODES.indexOf(memoryPalette);
    const next = VALID_MODES[(idx + 1) % VALID_MODES.length] ?? "mono";
    setPaletteStore(next, true);
    */
    setPaletteStore("classic", true);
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
