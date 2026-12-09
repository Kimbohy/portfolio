import { ArrowDown } from "lucide-react";
import styles from "./Hero.module.css";

export default function ScrollButton({
  targetId = "about",
}: {
  targetId?: string;
}) {
  return (
    <a href={`#${targetId}`} className={styles.scroll}>
      <span className={styles.arrow}>
        <ArrowDown size={16} strokeWidth={1.5} />
      </span>
      About me
    </a>
  );
}
