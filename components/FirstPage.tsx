import type { Mode } from "@/context/PortfolioMode";
import FlipWordsCp from "./FirstPage/FlipWords";
import Header from "./FirstPage/Header";
import ParticleLandscape from "./FirstPage/ParticleLandscape";
import ScrollButton from "./FirstPage/ScrollButton";
import { TextHoverEffect } from "./ui/text-hover-effect";
import styles from "./FirstPage/Hero.module.css";

interface FirstPageProps {
  mode?: Mode;
  showHeader?: boolean;
  topId?: string;
  aboutId?: string;
}

function FirstPage({
  mode = "dev",
  showHeader = true,
  topId = "top",
  aboutId = "about",
}: FirstPageProps) {
  return (
    <section
      id={topId}
      className={styles.hero}
      aria-labelledby={`${topId}-title`}
    >
      {showHeader && <Header />}
      <ParticleLandscape mode={mode} />
      <div className={styles.intro}>
        <p className={styles.welcome}>
          {mode === "ml" ? "Welcome to ML" : "Welcome"}
        </p>
        <h1 className={styles.title} id={`${topId}-title`}>
          <TextHoverEffect
            text={mode === "ml" ? "Data scientist" : "Developer"}
            title={mode === "ml" ? "Data science" : "Developer"}
          />
        </h1>
        <FlipWordsCp mode={mode} />
      </div>
      <ScrollButton targetId={aboutId} />
    </section>
  );
}

export default FirstPage;
