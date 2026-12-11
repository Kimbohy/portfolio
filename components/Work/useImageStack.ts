import { useEffect, useRef, useState } from "react";

import type { ProjectImage } from "@/const/works";

const EXCHANGE_DELAY = 150;

export function useImageStack(initialImages: ProjectImage[]) {
  const [images, setImages] = useState(initialImages);
  const [isExchanging, setIsExchanging] = useState(false);
  const pendingOrder = useRef(initialImages);

  useEffect(() => {
    if (!isExchanging) return;
    const timeout = setTimeout(() => {
      setImages(pendingOrder.current);
      setIsExchanging(false);
    }, EXCHANGE_DELAY);
    return () => clearTimeout(timeout);
  }, [isExchanging]);

  function exchange(next: ProjectImage[]) {
    pendingOrder.current = next;
    setIsExchanging(true);
  }

  function bringToFront(src: string) {
    const next = [...pendingOrder.current];
    const index = next.findIndex((image) => image.src === src);
    if (index < 0) return;
    const [clicked] = next.splice(index, 1);
    next.unshift(clicked);
    exchange(next);
  }

  function rotate() {
    const [front, ...rest] = pendingOrder.current;
    if (rest.length) exchange([...rest, front]);
  }

  return { images, isExchanging, bringToFront, rotate };
}
