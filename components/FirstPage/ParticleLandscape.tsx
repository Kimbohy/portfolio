"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useMode, type Mode } from "@/context/PortfolioMode";
import { hasLimitedGraphicsBudget } from "@/utils/device";
import { scheduleGlitches } from "@/utils/glitch";
import {
  anomalyPosition,
  createTerrainRenderer,
  RIPPLE_DURATION,
} from "./terrain";
import styles from "./Hero.module.css";

function mountLandscape(
  hero: HTMLElement,
  host: HTMLDivElement,
  back: HTMLCanvasElement,
  front: HTMLCanvasElement,
  echo: HTMLCanvasElement,
  elapsed: RefObject<number>,
) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const lowPower = hasLimitedGraphicsBudget();
  const theme = getComputedStyle(host);
  const colors = [
    "--color-primary-light",
    "--color-gradient-mid",
    "--particle-light",
    "--color-secondary",
  ].map((name) => theme.getPropertyValue(name).trim());

  let width = 0;
  let height = 0;
  let scale = 1;
  let heroTop = 0;
  let heroHeight = 1;
  let inView = false;
  let drawBack: ReturnType<typeof createTerrainRenderer>;
  let drawFront: ReturnType<typeof createTerrainRenderer>;
  let frame = 0;
  let lastDraw: number | undefined;
  let nextDraw = 0;
  let seconds = elapsed.current;
  let interval = 1000 / 24;
  let scrollDirty = false;
  let resizeTimer = 0;
  let stopGlitches: (() => void) | undefined;

  function resizeTerrain() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return false;
    const compact = lowPower || w < 700;
    // Bound both high-DPI and ultrawide backing stores.
    const dpi = Math.min(
      devicePixelRatio,
      compact ? 1.25 : 1.5,
      2400 / w,
      1200 / h,
    );
    const bounds = hero.getBoundingClientRect();
    heroTop = bounds.top + window.scrollY;
    heroHeight = Math.max(1, bounds.height);
    if (w === width && h === height && dpi === scale) return false;
    width = w;
    height = h;
    scale = dpi;
    const options = { width, height, scale, compact, colors };
    drawBack = createTerrainRenderer(back, { ...options, distant: true });
    drawFront = createTerrainRenderer(front, { ...options, distant: false });
    interval = 1000 / (lowPower ? 12 : compact ? 18 : 24);
    return true;
  }

  function draw() {
    drawBack?.(seconds);
    drawFront?.(seconds);
  }

  function updateScroll() {
    scrollDirty = false;
    const distance = Math.max(0, Math.min(window.scrollY - heroTop, heroHeight));
    const progress = distance / heroHeight;
    // Start at the speed of the scroll, then ease the travel as About covers the valley.
    const travel = distance / (1 + progress);
    host.style.setProperty("--terrain-travel", `${travel.toFixed(2)}px`);
    host.style.setProperty("--hero-exit", progress.toFixed(4));
  }

  function queueScroll() {
    scrollDirty = true;
  }

  function animate(now: number) {
    if (scrollDirty) updateScroll();
    if (now >= nextDraw) {
      if (lastDraw !== undefined)
        seconds += Math.min(now - lastDraw, 120) / 1000;
      draw();
      lastDraw = now;
      nextDraw = now + interval - ((now - nextDraw) % interval);
    }
    frame = requestAnimationFrame(animate);
  }

  function showGlitch(visible: boolean) {
    echo.hidden = !visible;
    if (!visible) return;
    // Copy a thin, transparent strip of the bank a few pixels to one side.
    const { x, y } = anomalyPosition();
    const left = Math.floor(x * width);
    const top = Math.floor(y * height);
    const w = Math.min(58, Math.floor(width * 0.08));
    const h = 5;
    echo.width = Math.round(w * scale);
    echo.height = Math.round(h * scale);
    const ctx = echo.getContext("2d");
    ctx?.drawImage(
      front,
      left * scale,
      top * scale,
      echo.width,
      echo.height,
      0,
      0,
      echo.width,
      echo.height,
    );
    Object.assign(echo.style, {
      left: `${left + 3}px`,
      top: `${top}px`,
      width: `${w}px`,
      height: `${h}px`,
    });
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastDraw = undefined;
    nextDraw = 0;
    scrollDirty = false;
    window.removeEventListener("scroll", queueScroll);
    stopGlitches?.();
    stopGlitches = undefined;
    clearTimeout(resizeTimer);
  }

  function sync() {
    stop();
    if (!inView || document.hidden) return;
    if (preference.matches) seconds = Math.max(seconds, RIPPLE_DURATION);
    resizeTerrain();
    draw();
    if (preference.matches) {
      host.style.removeProperty("--terrain-travel");
      host.style.removeProperty("--hero-exit");
      return;
    }
    updateScroll();
    window.addEventListener("scroll", queueScroll, { passive: true });
    frame = requestAnimationFrame(animate);
    if (!lowPower) {
      stopGlitches = scheduleGlitches(showGlitch, 9000, 20000, 115);
    }
  }

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  visibility.observe(hero);
  const resize = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    if (inView && !document.hidden) {
      resizeTimer = window.setTimeout(() => {
        if (resizeTerrain()) draw();
        if (frame) updateScroll();
      }, 140);
    }
  });
  resize.observe(host);
  preference.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    elapsed.current = seconds;
    stop();
    visibility.disconnect();
    resize.disconnect();
    document.removeEventListener("visibilitychange", sync);
    preference.removeEventListener("change", sync);
  };
}

export default function ParticleLandscape({ mode }: { mode: Mode }) {
  const { mode: activeMode } = useMode();
  const layer = useRef<HTMLDivElement>(null);
  const far = useRef<HTMLCanvasElement>(null);
  const near = useRef<HTMLCanvasElement>(null);
  const slice = useRef<HTMLCanvasElement>(null);
  // The canvases unmount when switching modes. Keep each hero's place in its ripple.
  const elapsed = useRef(0);

  useEffect(() => {
    const host = layer.current;
    const back = far.current;
    const front = near.current;
    const echo = slice.current;
    const hero = host?.parentElement;
    if (!host || !back || !front || !echo || !hero || activeMode !== mode)
      return;

    return mountLandscape(hero, host, back, front, echo, elapsed);
  }, [mode, activeMode]);

  if (activeMode !== mode) return null;
  return (
    <div ref={layer} className={styles.landscape} aria-hidden="true">
      <canvas ref={far} className={styles.far} />
      <div className={styles.near}>
        <canvas ref={near} className={styles.surface} />
        <canvas ref={slice} className={styles.slice} hidden />
      </div>
    </div>
  );
}
