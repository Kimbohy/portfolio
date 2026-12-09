"use client";

import { useEffect, useRef } from "react";
import { modeForSectionHash, useMode } from "@/context/PortfolioMode";

/**
 * Gère les liens d'ancre (#about, #work-ml, ...) :
 *  - bascule dans le bon mode si le hash l'exige
 *  - nettoie le hash de l'URL après la navigation
 */
export default function HashSync() {
  const { mode, setMode } = useMode();

  const pendingSection = useRef("");

  useEffect(() => {
    let clearTimer: number | undefined;
    let frame: number | undefined;
    function syncHash() {
      window.clearTimeout(clearTimer);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      const { hash } = window.location;
      const target = modeForSectionHash(hash);
      if (!target) return;
      if (target !== mode) {
        pendingSection.current = hash;
        setMode(target);
        return;
      }

      // The browser initially targeted an inert panel. Wait for the new layout.
      if (pendingSection.current === hash) {
        pendingSection.current = "";
        frame = window.requestAnimationFrame(() => {
          document
            .getElementById(hash.slice(1))
            ?.scrollIntoView({ behavior: "instant" });
        });
      }
      clearTimer = window.setTimeout(() => {
        const current = window.location;
        if (current.hash === hash) {
          window.history.replaceState(
            window.history.state,
            "",
            current.pathname + current.search,
          );
        }
      }, 400);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.clearTimeout(clearTimer);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [mode, setMode]);

  return null;
}
