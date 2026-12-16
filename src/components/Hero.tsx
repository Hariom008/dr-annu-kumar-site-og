import type { ReactNode } from "react";
import styles from "./Hero.module.css";
import { site } from "@/data/site";

/**
 * Opening section. Text and buttons are built here.
 * The photo columns are passed in as `children` so we can add them in a later step.
 *
 * Order in the HTML: intro, photos, proof. On desktop the photos sit in a
 * right-hand column; on mobile they appear between the intro and the stats.
 */
export default function Hero({ children }: { children?: ReactNode }) {
  const { doctor } = site;
  const words = doctor.name.split(" ");
  const firstLine = words.slice(0, -1).join(" "); // "Dr. Annu"
  const lastWord = words[words.length - 1]; // "Kumar"

  return (
    <section className={styles.hero}>
      {/* ---------- Intro ---------- */}
      <div className={styles.intro}>
        <div className={styles.eyebrow}>
          <span className={styles.reveal}>
            {doctor.city.toUpperCase()} · {doctor.yearsExperience} YEARS EXPERIENCE
            <span className={styles.desktopOnly}> OVERALL</span>
          </span>
        </div>

        <h1 className={styles.name}>
          <span className={styles.line}>
            <span className={styles.reveal} style={{ animationDelay: "0.15s" }}>
              {firstLine}
            </span>
          </span>
          <span className={styles.line}>
            <span className={`${styles.reveal} ${styles.surname}`} style={{ animationDelay: "0.3s" }}>
              {lastWord}
            </span>
          </span>
        </h1>

        <div className={styles.clip}>
          <p className={`${styles.reveal} ${styles.title}`} style={{ animationDelay: "0.5s" }}>
            {doctor.title.toUpperCase()}
          </p>
        </div>

        <p className={styles.qualification}>{doctor.qualification}</p>
      </div>

      {/* ---------- Photos (added in the next step) ---------- */}
      {children ? <div className={styles.media}>{children}</div> : null}

      {/* ---------- Proof and buttons ---------- */}
      <div className={styles.proof}>
        <div className={styles.stat}>
          <div className={styles.statNumber}>{doctor.recommendPercent}%</div>
          <div className={styles.statText}>
            of {doctor.recommendCount} patients
            <br />
            recommend Dr. Kumar
          </div>
        </div>

        <div className={styles.buttons}>
          <a href="#book" className={styles.primaryButton}>
            <svg width="18" height="20" viewBox="0 0 22 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="1" y="4" width="20" height="19" />
              <path d="M1 10h20M6 1v6M16 1v6" />
            </svg>
            BOOK A VISIT
          </a>
          <a href="#book" className={styles.secondaryButton}>
            <svg width="22" height="16" viewBox="0 0 26 18" fill="currentColor" aria-hidden="true">
              <rect x="0" y="2" width="17" height="14" rx="2" />
              <path d="M18 9l8-6v12z" />
            </svg>
            VIDEO CONSULT
          </a>
        </div>
      </div>
    </section>
  );
}