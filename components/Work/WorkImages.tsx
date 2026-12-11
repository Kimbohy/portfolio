import { motion } from "motion/react";
import type { ProjectImage } from "@/const/works";
import Image from "next/image";
import { useImageStack } from "./useImageStack";

const MotionDiv = motion.div;
const STACK_OFFSET = 12;

/** Pile d'images "desktop / web" (ratio ~3:2). */
export default function WorkImages({ slides }: { slides: ProjectImage[] }) {
  const { images, isExchanging, bringToFront, rotate } = useImageStack(slides);
  const stackPadding = Math.max(images.length - 1, 0) * STACK_OFFSET;

  return (
    <div
      className="relative w-full md:w-[600px] aspect-[3/2]"
      style={{
        paddingBottom: `${stackPadding}px`,
        paddingRight: `${stackPadding}px`,
      }}
    >
      {images.length > 1 && (
        <button
          type="button"
          onClick={rotate}
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded focus:bg-background focus:p-2 focus:text-secondary"
        >
          Next project screenshot
        </button>
      )}
      {images.map((image, index) => {
        const position = index * STACK_OFFSET;
        const zIndex = 10 - index;
        const brightness = index === 0 ? 1 : 1 / (index + 1);
        return (
          <MotionDiv
            key={image.src}
            layoutId={image.src}
            className="w-full max-h-[400px] md:w-[600px] rounded-xl absolute cursor-pointer overflow-hidden select-none [touch-action:pan-y_pinch-zoom]!"
            style={{
              left: `${position}px`,
              bottom: `${position}px`,
              zIndex: zIndex,
              filter: `brightness(${brightness})`,
            }}
            onClick={() => bringToFront(image.src)}
            animate={{
              x: 0,
              y: 0,
              opacity: isExchanging ? 0.5 : 1,
            }}
            transition={{ duration: 0.3 }}
            exit={{ x: "100vw", opacity: 0 }}
            whileHover={index !== 0 ? { x: 10, y: -10 } : undefined}
            drag={index === 0 && images.length != 1 ? true : false}
            dragSnapToOrigin={index === 0}
            dragConstraints={{ left: -170, right: 170, top: -200, bottom: 200 }}
            dragElastic={0.1}
            onDragEnd={(event, info) => {
              if (index === 0 && event.type !== "pointercancel") {
                const swipeThreshold = 40;
                if (
                  Math.abs(info.offset.x) > swipeThreshold ||
                  Math.abs(info.offset.y) > swipeThreshold
                ) {
                  rotate();
                }
              }
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full h-auto"
              sizes="(min-width: 768px) 600px, 100vw"
              draggable={false}
            />
          </MotionDiv>
        );
      })}
    </div>
  );
}
