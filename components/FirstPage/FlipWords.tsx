import type { Mode } from "@/context/PortfolioMode";
import { FlipWords } from "@/components/ui/flip-words";
import styles from "./Hero.module.css";

const words = {
  ml: ["datasets", "features", "models", "evaluation", "inference"],
  dev: ["detail", "quality", "accuracy", "craftsmanship", "thoroughness"],
};

export default function FlipWordsCp({ mode = "dev" }: { mode?: Mode }) {
  return (
    <p className={styles.tagline}>
      <span>{mode === "ml" ? "Optimize" : "Emphasize"}</span>{" "}
      <FlipWords words={words[mode]} mode={mode} />
    </p>
  );
}
