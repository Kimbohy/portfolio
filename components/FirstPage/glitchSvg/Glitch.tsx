import { useGlitch } from "@/utils/glitch";
import Image from "next/image";

const path = "/images/logo/";
const framesName = [
  "Frame 1.svg",
  "Frame 2.svg",
  "Frame 3.svg",
  "Frame 4.svg",
  "Frame 5.svg",
];

export default function Glitch({ href }: { href: string }) {
  const currentFrame = useGlitch(true, framesName.length - 1);

  return (
    <a href={href} aria-label="Back to the top" className="flex items-center">
      <div className="relative w-[80px] md:w-[100px]">
        {framesName.map((frame, index) => (
          <Image
            key={frame}
            src={`${path}${frame}`}
            alt=""
            className={`w-full h-full ${index === currentFrame ? "block" : "hidden"}`}
            width={273}
            height={173}
            sizes="(min-width: 768px) 100px, 80px"
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>
    </a>
  );
}
