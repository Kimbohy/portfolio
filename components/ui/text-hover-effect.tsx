"use client";

import type { PointerEvent } from "react";
import styles from "../FirstPage/Hero.module.css";

function moveSpot(event: PointerEvent<HTMLSpanElement>) {
  const { offsetX, offsetY } = event.nativeEvent;
  event.currentTarget.style.setProperty("--spot-x", `${offsetX}px`);
  event.currentTarget.style.setProperty("--spot-y", `${offsetY}px`);
}

export function TextHoverEffect({
  text,
  title,
}: {
  text: string;
  title: string;
}) {
  return (
    <span
      className={styles.hoverText}
      data-text={text}
      title={title}
      onPointerDown={moveSpot}
      onPointerMove={moveSpot}
    >
      {text}
    </span>
  );
}
