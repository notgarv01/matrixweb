"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type FontPackId = "studio" | "cyber" | "editorial" | "slab";

export interface FontPackMeta {
  id: FontPackId;
  label: string;
  summary: string;
  fonts: string;
}

export const FONT_PACKS: FontPackMeta[] = [
  {
    id: "studio",
    label: "Studio Serif",
    summary: "Playfair + Zilla Slab + Newsreader",
    fonts: "Playfair Display, Zilla Slab, Cormorant Garamond, Newsreader, IBM Plex Mono",
  },
  {
    id: "cyber",
    label: "Techno Mono",
    summary: "Orbitron + Silkscreen + Plex Mono",
    fonts: "Orbitron, Zilla Slab, Silkscreen, IBM Plex Mono, Space Mono",
  },
  {
    id: "editorial",
    label: "Classic Print",
    summary: "Cinzel + Abril + Lora Serif",
    fonts: "Cinzel, Abril Fatface, Cormorant Garamond, Lora, Courier Prime",
  },
  {
    id: "slab",
    label: "Slab Atelier",
    summary: "Fraunces + Bitter + Instrument Serif",
    fonts: "Fraunces, Zilla Slab, Instrument Serif, Bitter, JetBrains Mono",
  },
];

const STORAGE_KEY = "matrix-font-pack";
let memoryPack: FontPackId = "studio";
const listeners = new Set<() => void>();

function applyFontAttribute(pack: FontPackId) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-font-pack", pack);
  }
}

function isFontPack(val: string | null): val is FontPackId {
  return (
    val === "studio" ||
    val === "cyber" ||
    val === "editorial" ||
    val === "slab"
  );
}

function setFontPackStore(next: FontPackId, persist = true) {
  memoryPack = next;
  applyFontAttribute(next);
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

function getSnapshot(): FontPackId {
  return memoryPack;
}

function getServerSnapshot(): FontPackId {
  return "studio";
}

interface FontPackContextValue {
  pack: FontPackId;
  setPack: (next: FontPackId) => void;
  cyclePack: () => void;
}

const FontPackContext = createContext<FontPackContextValue>({
  pack: "studio",
  setPack: () => { },
  cyclePack: () => { },
});

export function FontPackProvider({ children }: { children: ReactNode }) {
  const pack = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    let initial: FontPackId = "studio";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isFontPack(saved)) {
        initial = saved;
      }
    } catch {
      // Ignore storage access errors
    }
    setFontPackStore(initial, false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isFontPack(e.newValue)) {
        setFontPackStore(e.newValue, false);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setPack = useCallback((next: FontPackId) => {
    setFontPackStore(next, true);
  }, []);

  const cyclePack = useCallback(() => {
    const idx = FONT_PACKS.findIndex((p) => p.id === memoryPack);
    const next = FONT_PACKS[(idx + 1) % FONT_PACKS.length]?.id ?? "studio";
    setFontPackStore(next, true);
  }, []);

  return (
    <FontPackContext.Provider value={{ pack, setPack, cyclePack }}>
      {children}
    </FontPackContext.Provider>
  );
}

export function useFontPack() {
  return useContext(FontPackContext);
}
