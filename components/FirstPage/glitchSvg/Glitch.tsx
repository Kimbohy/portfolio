import { useGlitch } from "@/utils/glitch";
import Image from "next/image";
import Link from "next/link";

const path = "/images/logo/";
const framesName = [
  "Frame 1.svg",
  "Frame 2.svg",
  "Frame 3.svg",
  "Frame 4.svg",
  "Frame 5.svg",
];

export default function Glitch({ href, label }: { href: string; label: string }) {
  const currentFrame = useGlitch(true, framesName.length - 1);
  const Anchor = href.startsWith("/") ? Link : "a";

  return (
    <Anchor href={href} aria-label={label} className="flex items-center">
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
    </Anchor>
  );
}
