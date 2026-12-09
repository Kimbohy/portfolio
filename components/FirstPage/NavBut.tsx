import { motion } from "motion/react";
import Link from "next/link";

const MotionLink = motion.create(Link);

const containerVariants = {
  hidden: {
    opacity: 0,
    scale: 1,
    y: "-10vh",
  },
  visible: {
    y: 0,
    opacity: 1,
  },
};

function NavBut({
  text,
  to,
  D_lay,
  onClick,
}: {
  text: string;
  to: string;
  D_lay: number;
  onClick?: () => void;
}) {
  const Anchor = to.startsWith("/") ? MotionLink : motion.a;
  return (
    <Anchor
      href={to}
      variants={containerVariants}
      transition={{ type: "spring", stiffness: 40, delay: D_lay }}
      className="h-full group flex items-center justify-center"
      onClick={onClick}
    >
      <span className="relative inline-block cursor-pointer text-secondary text-base md:text-xl lg:text-2xl group-hover:translate-y-[-4px] transition-all duration-200">
        {text}
      </span>
    </Anchor>
  );
}

export default NavBut;
