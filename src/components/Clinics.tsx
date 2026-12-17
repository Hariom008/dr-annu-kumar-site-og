import styles from "./Clinics.module.css";
import { site, type Site } from "@/data/site";
import { clinicMapsEmbedSrc, clinicMapsSearchHref } from "@/lib/maps";

type Clinic = Site["clinics"][number];

function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <article className={styles.card}>
      <div className={styles.map}>
        <iframe
          className={styles.mapFrame}
          src={clinicMapsEmbedSrc(clinic)}
          title={`Map of ${clinic.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className={styles.content}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{clinic.name}</h3>
          <span className={styles.rating}>
            <span aria-hidden="true">★</span> {clinic.rating.toFixed(1)}
          </span>
        </div>

        <p className={styles.address}>
          {clinic.address}, {clinic.landmark}
        </p>

        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Hours</span>
          <span className={styles.infoValue}>
            {clinic.days} · {clinic.hours}
          </span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Consultation fee</span>
          <span className={styles.infoValue}>₹{clinic.consultationFee}</span>
        </div>

        <div className={styles.actions}>
          <a
            href={clinicMapsSearchHref(clinic)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.directions}
          >
            DIRECTIONS
          </a>
          <a href="#book" className={styles.bookHere}>
            BOOK HERE
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Clinics() {
  return (
    <section id="clinics" className={styles.section}>
      <h2 className={styles.heading}>VISIT</h2>
      <div className={styles.grid}>
        {site.clinics.map((clinic) => (
          <ClinicCard key={clinic.id} clinic={clinic} />
        ))}
      </div>
    </section>
  );
}