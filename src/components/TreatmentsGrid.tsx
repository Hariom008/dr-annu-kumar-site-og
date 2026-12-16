import { site } from "@/data/site";
import styles from "./TreatmentsGrid.module.css";

// Lets long compound names like "Complete/Partial" break cleanly after the
// slash instead of wherever the browser is forced to split mid-word.
function withSlashBreaks(name: string) {
  const parts = name.split("/");
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 ? (
        <>
          /<wbr />
        </>
      ) : null}
    </span>
  ));
}

export default function TreatmentsGrid() {
  return (
    <section id="treatments" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>TREATMENTS</h2>
          <a href="#book" className={styles.bookLink}>
            BOOK A CONSULTATION
          </a>
        </div>
        <div className={styles.divider} />
        <div className={styles.grid}>
          {site.treatments.map((name, i) => (
            <article key={name} className={styles.card}>
              <div className={styles.number}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className={styles.title}>{withSlashBreaks(name)}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}