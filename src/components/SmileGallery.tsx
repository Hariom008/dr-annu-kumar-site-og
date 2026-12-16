"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site, type PhotoSlot } from "@/data/site";
import styles from "./SmileGallery.module.css";

function Half({ slot, variant }: { slot: PhotoSlot; variant: "before" | "after" }) {
  return (
    <div className={variant === "after" ? styles.afterHalf : styles.half}>
      {slot.src ? (
        <Image
          src={slot.src}
          alt={slot.label}
          fill
          sizes="(max-width: 768px) 50vw, 17vw"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <span className={styles.placeholderLabel}>{slot.label.toUpperCase()}</span>
      )}
    </div>
  );
}

export default function SmileGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = site.smileGallery.length;

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (track && slide) {
      track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    }
    setActive(i);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActive(Math.min(count - 1, Math.max(0, index)));
  };

  return (
    <section id="gallery" className={styles.section}>
      <h2 className={styles.heading}>SHOWCASE</h2>

      <div className={styles.track} ref={trackRef} onScroll={handleScroll}>
        {site.smileGallery.map((pair, i) => (
          <div className={styles.slide} key={i}>
            <div className={styles.pair}>
              <Half slot={pair.before} variant="before" />
              <Half slot={pair.after} variant="after" />
              <button
                type="button"
                className={styles.navButton}
                aria-label="Show next smile comparison"
                onClick={() => scrollToIndex((i + 1) % count)}
              >
                <span aria-hidden="true">&lsaquo; &rsaquo;</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.dots}>
        {site.smileGallery.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to smile comparison ${i + 1}`}
            aria-current={i === active}
            className={i === active ? styles.dotActive : styles.dot}
            onClick={() => scrollToIndex(i)}
          />
        ))}
      </div>

      <a href="#gallery" className={styles.link}>
        SMILE GALLERY
      </a>
    </section>
  );
}