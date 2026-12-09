"use client";

import type { PointerEvent } from "react";
import { displayName } from "@/const/profile";
import { useMode, type Mode } from "@/context/PortfolioMode";
import styles from "./Hero.module.css";

function moveSpot(event: PointerEvent<HTMLSpanElement>) {
  const { offsetX, offsetY } = event.nativeEvent;
  event.currentTarget.style.setProperty("--spot-x", `${offsetX}px`);
  event.currentTarget.style.setProperty("--spot-y", `${offsetY}px`);
}

export default function HeroTitle({ mode, id }: { mode: Mode; id: string }) {
  const { mode: activeMode } = useMode();
  const Heading = activeMode === mode ? "h1" : "p";
  const text = mode === "ml" ? "Data scientist" : "Developer";

  return (
    <Heading id={id}>
      <span className={styles.welcome}>
        {displayName} · {mode === "ml" ? "AI Engineer" : "Full Stack"}
      </span>{" "}
      <span className={styles.title}>
        <span
          className={styles.hoverText}
          data-text={text}
          title={mode === "ml" ? "Data science" : text}
          onPointerDown={moveSpot}
          onPointerMove={moveSpot}
        >
          {text}
        </span>
      </span>
    </Heading>
  );
}
