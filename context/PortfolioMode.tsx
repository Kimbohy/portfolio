"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { parseAsStringLiteral, useQueryState } from "nuqs";

export const MODES = ["dev", "ml"] as const;
export type Mode = (typeof MODES)[number];

const sectionIds = new Set(["top", "about", "work", "contact"]);

export function modeForSectionHash(hash: string): Mode | null {
  const id = hash.slice(1);
  const ml = id.endsWith("-ml");
  return sectionIds.has(ml ? id.slice(0, -3) : id) ? (ml ? "ml" : "dev") : null;
}

const modeParser = parseAsStringLiteral(MODES).withOptions({
  history: "replace",
  shallow: true,
  clearOnDefault: true,
});
const modeParsers = {
  dev: modeParser.withDefault("dev"),
  ml: modeParser.withDefault("ml"),
};

type UrlSetter = (mode: Mode) => unknown;

interface ModeContextType {
  mode: Mode;
  toggle: () => void;
  setMode: (mode: Mode) => void;
}

const ModeContext = createContext<ModeContextType | null>(null);

/**
 * Synchronise le mode avec le paramètre d'URL `?mode=ml`.
 *
 * Ce composant est le SEUL à lire les search params. Il est isolé dans son
 * propre <Suspense> : sans ça, `useSearchParams` (utilisé en interne par nuqs)
 * force Next.js à rendre TOUTE la page côté client (bailout CSR).
 */
function ModeUrlSync({
  defaultMode,
  onUrlModeChange,
  registerUrlSetter,
}: {
  defaultMode: Mode;
  onUrlModeChange: (mode: Mode) => void;
  registerUrlSetter: (setter: UrlSetter | null) => void;
}) {
  const [urlMode, setUrlMode] = useQueryState("mode", modeParsers[defaultMode]);

  useEffect(() => {
    registerUrlSetter(setUrlMode);
    return () => registerUrlSetter(null);
  }, [registerUrlSetter, setUrlMode]);

  // URL -> état (arrivée sur ?mode=ml, retour arrière, etc.)
  useLayoutEffect(() => {
    const target = modeForSectionHash(window.location.hash) ?? urlMode;
    onUrlModeChange(target);
    if (target !== urlMode) void setUrlMode(target);
  }, [urlMode, onUrlModeChange, setUrlMode]);

  return null;
}

export function PortfolioProvider({
  children,
  defaultMode = "dev",
}: {
  children: ReactNode;
  defaultMode?: Mode;
}) {
  const [mode, setModeState] = useState<Mode>(defaultMode);
  const urlSetterRef = useRef<UrlSetter | null>(null);

  const registerUrlSetter = useCallback((setter: UrlSetter | null) => {
    urlSetterRef.current = setter;
  }, []);

  // état -> URL
  const setMode = useCallback((next: Mode) => {
    setModeState(next);
    void urlSetterRef.current?.(next);
  }, []);

  const toggle = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
    setMode(mode === "dev" ? "ml" : "dev");
  }, [mode, setMode]);

  const value = useMemo(
    () => ({ mode, toggle, setMode }),
    [mode, toggle, setMode],
  );

  return (
    <ModeContext.Provider value={value}>
      {children}
      <Suspense fallback={null}>
        <ModeUrlSync
          defaultMode={defaultMode}
          onUrlModeChange={setModeState}
          registerUrlSetter={registerUrlSetter}
        />
      </Suspense>
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error("useMode must be used within a <PortfolioProvider>");
  }
  return context;
}
