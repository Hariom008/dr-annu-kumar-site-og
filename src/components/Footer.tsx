import styles from "./Footer.module.css";
import { site } from "@/data/site";

/**
 * Site footer: logo, quick links, and copyright.
 * Mirrors the "dr. annu kumar" wordmark split used in Header.tsx
 * (first word(s) bold, last word light), so both stay in sync if
 * the doctor's name ever changes in site.ts.
 */
export default function Footer() {
  const words = site.doctor.name.toLowerCase().split(" ");
  const firstName = words.slice(0, -1).join(" ");
  const lastName = words[words.length - 1];

  return (
    <footer className={styles.footer}>
      <a href="#" className={styles.logo} aria-label={site.doctor.name}>
        <span className={styles.logoBold}>{firstName}</span>{" "}
        <span>{lastName}</span>
      </a>

      <nav className={styles.links} aria-label="Footer">
        <a href="#clinics" className={styles.link}>
          Clinics
        </a>
        <a href={`tel:${site.contact.phone}`} className={styles.link}>
          {site.contact.phone}
        </a>
        <a
          href={site.links.practoProfile}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.link} ${styles.linkUnderline}`}
        >
          Practo Profile
        </a>
        {/* Privacy policy text not yet provided by the client (see build plan) */}
        <a href="#privacy" className={styles.link}>
          Privacy
        </a>
      </nav>

      <p className={styles.copyright}>
        &copy; {site.copyrightYear} {site.doctor.name}
      </p>
    </footer>
  );
}