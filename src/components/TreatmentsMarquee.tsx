import styles from "./TreatmentsMarquee.module.css";
import { site } from "@/data/site";

/**
 * Blue band with the treatment names scrolling slowly from right to left.
 * The list is shown twice. When the first copy has scrolled out, the second
 * is exactly where the first started, so the loop looks endless.
 */
export default function TreatmentsMarquee() {
  const items = site.treatments;

  const list = (
    <>
      {items.map((name) => (
        <span key={name}>
          {name.toUpperCase()}
          <span className={styles.dot}>·</span>
        </span>
      ))}
    </>
  );

  return (
    <div className={styles.band}>
      <div className={styles.track}>
        <p className={styles.copy}>{list}</p>
        {/* Second copy is only for the looping effect; screen readers skip it */}
        <p className={styles.copy} aria-hidden="true">
          {list}
        </p>
      </div>
    </div>
  );
}