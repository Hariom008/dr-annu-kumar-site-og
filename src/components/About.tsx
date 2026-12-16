import { site } from "@/data/site";
import PictureSlot from "./PictureSlot";
import styles from "./About.module.css";

// Education, registration and memberships shown as one ordered list,
// matching the design: BDS, MDS, registration number, then memberships.
const educationRows = [
  ...site.education.map((e) => ({
    primary: e.degree,
    secondary: e.institution,
    year: String(e.year),
  })),
  {
    primary: site.registration.number,
    secondary: site.registration.council,
    year: String(site.registration.year),
  },
  ...site.memberships.map((m) => ({
    primary: "Member",
    secondary: m,
    year: null as string | null,
  })),
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <h2 className={styles.heading}>
        <span>ABOUT</span>
        <span>DR. KUMAR</span>
      </h2>

      <div className={styles.portraitCol}>
        <PictureSlot {...site.aboutPortrait} />
        <p className={styles.bio}>{site.doctor.bio}</p>
      </div>

      <div className={styles.detailsCol}>
        <div className={styles.label}>EDUCATION &amp; REGISTRATION</div>
        {educationRows.map((row, i) => (
          <div
            key={row.primary + row.secondary}
            className={i === 0 ? styles.rowFirst : styles.row}
          >
            <div>
              {row.primary}
              <br />
              <span className={styles.muted}>{row.secondary}</span>
            </div>
            {row.year && <span className={styles.muted}>{row.year}</span>}
          </div>
        ))}

        <div className={styles.label2}>EXPERIENCE</div>
        {site.experience.map((e) => (
          <div key={e.place} className={styles.experienceRow}>
            <div>
              {e.role}
              <br />
              <span className={styles.muted}>{e.place}</span>
            </div>
            <span className={`${styles.muted} ${styles.nowrap}`}>{e.years}</span>
          </div>
        ))}
      </div>
    </section>
  );
}