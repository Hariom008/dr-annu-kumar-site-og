"use client";

import { useState, type FormEvent } from "react";
import styles from "./BookingForm.module.css";
import { site } from "@/data/site";

type FieldErrors = Partial<Record<"name" | "phone" | "clinicId" | "preferredTime", string>>;

function whatsappHref(whatsapp: string | null): string | null {
  if (!whatsapp) return null;
  const digits = whatsapp.replace(/[^\d]/g, "");
  const message = `Hi, I'd like to book a consultation with ${site.doctor.name}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 2h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.5-.3-3.6-.8L3 20l1.3-4.2A8.4 8.4 0 0 1 3 11.5 8.5 8.5 0 0 1 11.5 3 8.5 8.5 0 0 1 21 11.5z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="2" y="6" width="14" height="12" rx="1.5" />
      <path d="M16 10.5 22 7v10l-6-3.5" />
    </svg>
  );
}

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [clinicId, setClinicId] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const waHref = whatsappHref(site.contact.whatsapp);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = "Enter your name.";
    if (!phone.trim()) nextErrors.phone = "Enter a phone number.";
    if (!clinicId) nextErrors.clinicId = "Choose a clinic.";
    if (!preferredTime.trim()) nextErrors.preferredTime = "Let us know a preferred time.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  const selectedClinic = site.clinics.find((clinic) => clinic.id === clinicId);

  return (
    <section id="book" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            {/* Decorative on desktop: two words, each rotated to read bottom-to-top */}
            <span className={styles.verticalHeading} aria-hidden="true">
              <span>CONTACT</span>
              <span>&amp; BOOK</span>
            </span>
            {/* Plain text version, shown on mobile; sr-only on desktop so it
                isn't announced twice alongside the rotated version above */}
            <span className={styles.mobileHeadingText}>Contact &amp; Book</span>
          </h2>

          <div className={styles.formArea}>
            {submitted ? (
              <div className={styles.confirmation}>
                <p className={styles.confirmationText}>
                  Thanks, {name}! We&rsquo;ll be in touch shortly about your
                  appointment{selectedClinic ? ` at ${selectedClinic.name}` : ""}.
                </p>
                <button
                  type="button"
                  className={styles.resetLink}
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setClinicId("");
                    setPreferredTime("");
                    setErrors({});
                  }}
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <>
                <p className={styles.intro}>
                  Call {site.contact.phone} or request an appointment below.
                </p>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      className={styles.input}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className={styles.error}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="phone">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91"
                      className={styles.input}
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className={styles.error}>
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className={styles.fieldsRow}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="clinic">
                        Clinic
                      </label>
                      <select
                        id="clinic"
                        className={`${styles.input} ${styles.select}`}
                        value={clinicId}
                        onChange={(event) => setClinicId(event.target.value)}
                        aria-invalid={Boolean(errors.clinicId)}
                        aria-describedby={errors.clinicId ? "clinic-error" : undefined}
                      >
                        <option value="">Select a clinic</option>
                        {site.clinics.map((clinic) => (
                          <option key={clinic.id} value={clinic.id}>
                            {clinic.name}
                          </option>
                        ))}
                      </select>
                      {errors.clinicId && (
                        <p id="clinic-error" className={styles.error}>
                          {errors.clinicId}
                        </p>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="preferredTime">
                        Preferred time
                      </label>
                      <input
                        id="preferredTime"
                        type="text"
                        placeholder="Day and time"
                        className={styles.input}
                        value={preferredTime}
                        onChange={(event) => setPreferredTime(event.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? "time-error" : undefined}
                      />
                      {errors.preferredTime && (
                        <p id="time-error" className={styles.error}>
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={styles.actions}>
                    <button type="submit" className={styles.submit}>
                      REQUEST APPOINTMENT
                    </button>
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.whatsapp}
                      >
                        <ChatIcon />
                        WHATSAPP
                      </a>
                    )}
                  </div>
                </form>

                {site.features.showPractoBooking && (
                  <a
                    href={site.links.practoProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.practoLink}
                  >
                    OR BOOK ON PRACTO, IN-CLINIC OR VIDEO
                  </a>
                )}
              </>
            )}
          </div>
        </div>

        {/* Decorative quick-contact icons; same destinations as the buttons above.
            Hidden on mobile — the design's mobile mockup doesn't include them and
            they'd just duplicate the Call / WhatsApp actions already on screen. */}
        <div className={styles.sidebar}>
          <a href={`tel:${site.contact.phone}`} className={styles.iconButton} aria-label="Call">
            <PhoneIcon />
          </a>
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconButton}
              aria-label="Chat on WhatsApp"
            >
              <ChatIcon />
            </a>
          ) : (
            <span className={styles.iconButton} aria-hidden="true">
              <ChatIcon />
            </span>
          )}
          {/* Video consultation isn't built yet (see build plan, Phase 2) */}
          <span className={styles.iconButton} aria-hidden="true">
            <VideoIcon />
          </span>
        </div>
      </div>
    </section>
  );
}