import type { Mode } from "@/context/PortfolioMode";
import FlipWordsCp from "./FirstPage/FlipWords";
import Header from "./FirstPage/Header";
import ParticleLandscape from "./FirstPage/ParticleLandscape";
import ScrollButton from "./FirstPage/ScrollButton";
import HeroTitle from "./FirstPage/HeroTitle";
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
        <HeroTitle mode={mode} id={`${topId}-title`} />
        <FlipWordsCp mode={mode} />
      </div>
      <ScrollButton targetId={aboutId} />
    </section>
  );
}

export default FirstPage;
