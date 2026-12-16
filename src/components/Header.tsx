import styles from "./Header.module.css";
import { site } from "@/data/site";

/**
 * Sticky site header.
 * Desktop: centred row of four links (as in the design).
 * Mobile: logo on the left, call / BOOK / menu on the right.
 * Both versions are in the HTML; CSS shows the right one for the screen size.
 */
export default function Header() {
  // "dr. annu" in bold, "kumar" in light weight, as in the design
  const words = site.doctor.name.toLowerCase().split(" ");
  const firstName = words.slice(0, -1).join(" ");
  const lastName = words[words.length - 1];

  return (
    <header className={styles.header}>
      {/* ---------- Desktop ---------- */}
      <nav className={styles.desktopNav} aria-label="Main">
        <a href="#treatments" className={styles.link}>
          <svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M1 2h24M1 14h24" />
          </svg>
          menu
        </a>
        <a href="#gallery" className={styles.link}>
          <svg width="22" height="26" viewBox="0 0 22 26" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M11 4C8 1 1 1 1 8c0 5 2 7 3 11s1 6 3 6 2-6 4-6 2 6 4 6 2-2 3-6 3-6 3-11c0-7-7-7-10-4z" />
          </svg>
          smile gallery
        </a>
        <a href="#book" className={styles.link}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 2h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2z" />
          </svg>
          call
        </a>
        <a href="#book" className={styles.link}>
          <svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <rect x="1" y="4" width="20" height="19" />
            <path d="M1 10h20M6 1v6M16 1v6" />
          </svg>
          book
        </a>
      </nav>

      {/* ---------- Mobile ---------- */}
      <div className={styles.mobileBar}>
        <a href="#" className={styles.logo} aria-label={site.doctor.name}>
          <span className={styles.logoBold}>{firstName}</span>{" "}
          <span>{lastName}</span>
        </a>
        <div className={styles.mobileActions}>
          <a href="#book" aria-label="Call" className={styles.iconButton}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 2h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2z" />
            </svg>
          </a>
          <a href="#book" className={styles.bookButton}>
            BOOK
          </a>
          {/* The menu will open a panel in a later step */}
          <button type="button" aria-label="Menu" className={styles.iconButton}>
            <svg width="22" height="14" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M1 2h24M1 14h24" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}