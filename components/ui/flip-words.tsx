"use client";

import { useEffect, useRef, useState } from "react";
import { useMode, type Mode } from "@/context/PortfolioMode";
import styles from "../FirstPage/Hero.module.css";

export function FlipWords({ words, mode }: { words: string[]; mode: Mode }) {
  const { mode: activeMode } = useMode();
  const element = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (mode !== activeMode || !element.current) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let inView = false;
    function sync() {
      clearInterval(timer);
      if (inView && !document.hidden && !preference.matches) {
        timer = window.setInterval(
          () => setIndex((i) => (i + 1) % words.length),
          3600,
        );
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(element.current);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [mode, activeMode, words]);

  return (
    <span ref={element}>
      <span className={styles.word} key={index}>
        {words[index]}
      </span>
    </span>
  );
}
