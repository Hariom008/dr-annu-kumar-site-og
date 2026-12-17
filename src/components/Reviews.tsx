"use client";

import { useEffect, useState } from "react";
import styles from "./Reviews.module.css";
import { site, type Site } from "@/data/site";
import { clinicMapsSearchHref } from "@/lib/maps";

type Review = Site["reviews"][number];

const PAGE_SIZE = 2;
const AUTO_ADVANCE_MS = 6000;

function chunk<T>(items: readonly T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

function clinicFor(clinicId: Review["clinicId"]) {
  return site.clinics.find((clinic) => clinic.id === clinicId);
}

const pages = chunk(site.reviews, PAGE_SIZE);

export default function Reviews() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (pages.length <= 1) return;
    const id = setInterval(() => {
      setActive((current) => (current + 1) % pages.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="reviews" className={styles.section}>
      <h2 className={styles.heading}>REVIEWS</h2>

      <div className={styles.track}>
        {pages[active].map((review) => {
          const clinic = clinicFor(review.clinicId);
          return (
            <article
              key={`${review.clinicId}-${review.name}`}
              className={styles.card}
            >
              {clinic && (
                <span className={styles.clinicTag}>{clinic.name}</span>
              )}
              <p className={styles.text}>&ldquo;{review.text}&rdquo;</p>
              <p className={styles.meta}>
                {review.name} <span className={styles.when}>· {review.when}</span>
              </p>
            </article>
          );
        })}
      </div>

      <div className={styles.dots}>
        {pages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show reviews, page ${index + 1} of ${pages.length}`}
            aria-current={index === active}
            className={
              index === active ? `${styles.dot} ${styles.dotActive}` : styles.dot
            }
          />
        ))}
      </div>

      <div className={styles.links}>
        {site.clinics.map((clinic) => (
          <a
            key={clinic.id}
            href={clinicMapsSearchHref(clinic)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {clinic.name.toUpperCase()} — ALL REVIEWS ON GOOGLE
          </a>
        ))}
      </div>
    </section>
  );
}