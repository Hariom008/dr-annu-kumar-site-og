"use client";

import { useState } from "react";
import styles from "./Faq.module.css";
import { site, PLACEHOLDER } from "@/data/site";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={open ? `${styles.chevron} ${styles.chevronOpen}` : styles.chevron}
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Faq() {
  // First question open by default, per the design.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section}>
      <h2 className={styles.heading}>FAQ</h2>
      <div className={styles.list}>
        {site.faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const isPlaceholder = faq.answer === PLACEHOLDER.answer;
          const buttonId = `faq-button-${index}`;
          const panelId = `faq-panel-${index}`;

          return (
            <div key={faq.question} className={styles.item}>
              <h3 className={styles.itemHeading}>
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronIcon open={isOpen} />
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.panel}
                >
                  <p
                    className={
                      isPlaceholder
                        ? `${styles.answer} ${styles.placeholder}`
                        : styles.answer
                    }
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}