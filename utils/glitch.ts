"use client";

import { useEffect, useState } from "react";
// One pending timer per effect, including the short reset between bursts.
export function scheduleGlitches(
  show: (visible: boolean) => void,
  minDelay: number,
  maxDelay: number,
  duration: number,
) {
  let timer: number;
  function queue() {
    timer = window.setTimeout(
      () => {
        show(true);
        timer = window.setTimeout(() => {
          show(false);
          queue();
        }, duration);
      },
      minDelay + Math.random() * (maxDelay - minDelay),
    );
  }
  queue();
  return () => {
    clearTimeout(timer);
    show(false);
  };
}

// Frame zero is the resting state for both the text and the multi-frame logo.
export function useGlitch(active: boolean, frames = 1) {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (!active) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let cancel: (() => void) | undefined;
    function sync() {
      cancel?.();
      cancel = undefined;
      if (!document.hidden && !preference.matches) {
        cancel = scheduleGlitches(
          (show) => {
            setFrame(show ? 1 + Math.floor(Math.random() * frames) : 0);
          },
          3000,
          8000,
          220,
        );
      }
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);
    return () => {
      cancel?.();
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", sync);
    };
  }, [active, frames]);
  return active ? frame : 0;
}
