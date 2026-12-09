import { ArrowDown } from "lucide-react";
import styles from "./Hero.module.css";

export default function ScrollButton({
  targetId = "about",
}: {
  targetId?: string;
}) {
  return (
    <a href={`#${targetId}`} className={styles.scroll}>
      <span className={styles.arrow} aria-hidden="true">
        <svg className={styles.arrowOutline} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="15.5" />
          <circle
            className={styles.arrowProgress}
            cx="16"
            cy="16"
            r="15.5"
            pathLength="100"
            transform="rotate(-90 16 16)"
          />
        </svg>
        <ArrowDown size={16} strokeWidth={1.5} />
      </span>
      About me
    </a>
  );
}
