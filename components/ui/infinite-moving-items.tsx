"use client";

import { cn } from "@/utils/cn";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent, TouchEvent } from "react";
import Image from "next/image";

const DURATION_SECONDS = {
  fast: 20,
  normal: 40,
  slow: 1000,
} as const;

export const InfiniteMovingItems = ({
  items,
  direction = "left",
  speed = "fast",
  suffix = "",
  className,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: keyof typeof DURATION_SECONDS;
  suffix?: string;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const groupWidth = useRef(0);
  const animationRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  // Valeurs de drag : stockées dans une ref (et pas en state) pour ne pas
  // re-render toute la liste à chaque mouvement de souris.
  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    lastTime: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const originalCopies = Math.max(3, Math.ceil(36 / Math.max(items.length, 1)));

  const repeatedItems = useMemo(() => {
    // At the smallest icon spacing, 20 icons cover the 1500px viewport.
    // Keep one more group for dragging and one for the animated translation.
    const viewportCopies = Math.ceil(20 / Math.max(items.length, 1));
    const repeatCount = Math.max(originalCopies, 2 + viewportCopies);
    return Array.from({ length: repeatCount }, (_, repeatIndex) =>
      items.map((item, itemIndex) => ({
        key: `${repeatIndex}-${itemIndex}-${item}`,
        value: item,
        duplicate: repeatIndex > 0,
      })),
    ).flat();
  }, [items, originalCopies]);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const scrollToOffset = (offset: number) => {
    const width = groupWidth.current;
    if (containerRef.current && width > 0) {
      containerRef.current.scrollLeft = ((offset % width) + width) % width;
    }
  };

  const startDrag = (clientX: number, timeStamp: number) => {
    const container = containerRef.current;
    if (!container) return;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    velocityRef.current = 0;
    dragRef.current = {
      active: true,
      startX: clientX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
      lastX: clientX,
      lastTime: timeStamp,
    };
    setIsDragging(true);
  };

  const moveDrag = (clientX: number, timeStamp: number) => {
    const container = containerRef.current;
    const drag = dragRef.current;
    if (!drag.active || !container) return;

    const deltaTime = timeStamp - drag.lastTime;
    if (deltaTime > 0) {
      velocityRef.current = (clientX - drag.lastX) / deltaTime;
    }

    const walk = clientX - container.offsetLeft - drag.startX;
    scrollToOffset(drag.scrollLeft - walk);

    drag.lastX = clientX;
    drag.lastTime = timeStamp;
  };

  const momentumScroll = () => {
    if (!containerRef.current || Math.abs(velocityRef.current) < 0.1) return;

    scrollToOffset(containerRef.current.scrollLeft - velocityRef.current * 10);
    velocityRef.current *= 0.95; // friction

    if (Math.abs(velocityRef.current) > 0.1) {
      animationRef.current = requestAnimationFrame(momentumScroll);
    }
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (Math.abs(velocityRef.current) > 0.5) momentumScroll();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragRef.current.active) return;
    e.preventDefault();
    moveDrag(e.pageX, e.timeStamp);
  };

  const handleTouchMove = (e: TouchEvent) => {
    moveDrag(e.touches[0].pageX, e.timeStamp);
  };

  useEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;
    if (!container || !scroller || !items.length) return;

    const measure = () => {
      const first = scroller.children[0];
      const next = scroller.children[items.length];
      const width =
        next.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (width <= 0) return;

      // One group includes the gap before the following copy. Use the original
      // track length to retain both the starting icons and the travel speed.
      const gap = parseFloat(getComputedStyle(scroller).columnGap);
      const originalWidth = originalCopies * width - gap;
      groupWidth.current = width;
      scrollToOffset((originalWidth - container.clientWidth) / 2);
      scroller.style.setProperty("--scroll-distance", `-${width}px`);
      const seconds = DURATION_SECONDS[speed] * width / originalWidth;
      scroller.style.setProperty("--animation-duration", `${seconds}s`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [speed, items.length, originalCopies]);

  return (
    <div
      ref={containerRef}
      className={cn(
        // touch-pan-y : le swipe horizontal est géré en JS, le vertical reste natif
        "scroller relative z-20 max-w-[1500px] touch-pan-y touch-pinch-zoom overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)] cursor-grab",
        isDragging && "cursor-grabbing",
        className,
      )}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}
      onMouseDown={(e) => startDrag(e.pageX, e.timeStamp)}
      onMouseMove={handleMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={(e) => startDrag(e.touches[0].pageX, e.timeStamp)}
      onTouchMove={handleTouchMove}
      onTouchEnd={endDrag}
      onTouchCancel={() => {
        velocityRef.current = 0;
        endDrag();
      }}
    >
      <ul
        ref={scrollerRef}
        style={{
          animationDirection: direction === "left" ? "normal" : "reverse",
          animationPlayState: isDragging ? "paused" : "running",
        }}
        className="animate-scroll flex min-w-full items-center shrink-0 gap-10 py-4 w-max flex-nowrap select-none"
      >
        {repeatedItems.map((item) => (
          <li key={item.key} aria-hidden={item.duplicate || undefined}>
            <Image
              src={`/images/icons/${item.value + suffix}.svg`}
              alt={item.duplicate ? "" : item.value}
              height={80}
              width={80}
              className="h-10 w-10 md:h-20 md:min-w-20 object-contain"
              sizes="(min-width: 768px) 80px, 40px"
              draggable={false}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
