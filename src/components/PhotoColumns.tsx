import styles from "./PhotoColumns.module.css";
import PictureSlot from "./PictureSlot";
import { site } from "@/data/site";

/**
 * Photo columns that drift slowly up and down beside the hero text.
 * Three columns on desktop, two on mobile.
 */
export default function PhotoColumns() {
  const columns = site.heroPhotoColumns;

  return (
    <div
      className={styles.frame}
      role="group"
      aria-label="Photos of Dr. Kumar, his clinics and patients"
    >
      {columns.map((photos, index) => (
        <div
          key={index}
          className={`${styles.column} ${index % 2 === 0 ? styles.up : styles.down} ${
            index === 2 ? styles.hideOnMobile : ""
          }`}
        >
          {photos.map((photo, i) => (
            <PictureSlot key={i} {...photo} />
          ))}
        </div>
      ))}
      <div className={styles.fadeTop} />
      <div className={styles.fadeBottom} />
    </div>
  );
}