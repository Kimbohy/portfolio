"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMode } from "@/context/PortfolioMode";
import { hasLimitedGraphicsBudget } from "@/utils/device";
import styles from "./ModeScene.module.css";

/**
 * Affiche les deux portfolios (Dev / ML) et anime la transition entre les deux.
 * Les panneaux reçoivent leur contenu en `props` : ils restent des Server
 * Components, seul ce wrapper est côté client.
 */
export default function ModeScene({
  dev,
  ml,
}: {
  dev: ReactNode;
  ml: ReactNode;
}) {
  const { mode } = useMode();

  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = scene.current?.querySelector<HTMLElement>(
      ":scope > :not([inert])",
    );
    if (!panel || !("IntersectionObserver" in window)) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const limited = hasLimitedGraphicsBudget();
    const targets = panel.querySelectorAll<HTMLElement>(
      limited ? '[data-reveal="heading"]' : "[data-reveal]",
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (item.dataset.revealState === "seen") continue;
        // Only arm an entrance after observing the element offscreen. Deep links
        // and restored scroll positions render their initial contents at full opacity.
        item.dataset.revealState = entry.isIntersecting ? "seen" : "pending";
        if (entry.isIntersecting) observer.unobserve(item);
      }
    });

    const stop = () => {
      observer.disconnect();
      observer.takeRecords();
      panel.removeAttribute("data-scroll-motion");
      targets.forEach((item) => {
        if (item.dataset.revealState === "pending")
          delete item.dataset.revealState;
      });
    };
    const sync = () => {
      if (reduced.matches) {
        stop();
        return;
      }
      panel.dataset.scrollMotion = limited ? "lite" : "full";
      targets.forEach((item) => {
        if (item.dataset.revealState !== "seen") observer.observe(item);
      });
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, [mode]);

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {mode === "dev" ? "Development mode enabled" : "ML mode enabled"}
      </div>

      <div ref={scene} className={styles.scene} data-mode={mode}>
        {/* `inert` : le panneau masqué n'est plus focusable ni lu par les lecteurs d'écran */}
        <div
          className={`${styles.panel} ${styles.panelDev}`}
          inert={mode !== "dev"}
        >
          {dev}
        </div>
        <div
          className={`${styles.panel} ${styles.panelMl}`}
          inert={mode !== "ml"}
        >
          {ml}
        </div>
      </div>
    </>
  );
}
