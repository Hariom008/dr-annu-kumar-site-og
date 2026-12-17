import type { Site } from "@/data/site";

type Clinic = Site["clinics"][number];

/**
 * Text used to find a clinic on Google Maps. Shared by anything that needs
 * a Maps link for a clinic (directions, map embed, "all reviews" link).
 */
export function clinicMapsQuery(clinic: Clinic): string {
  return `${clinic.name}, ${clinic.address}, ${clinic.landmark}`;
}

/** Opens the clinic's own Google Maps listing — directions, info, reviews. */
export function clinicMapsSearchHref(clinic: Clinic): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinicMapsQuery(clinic)
  )}`;
}

/** Keyless embeddable map centered on the clinic. No API key needed. */
export function clinicMapsEmbedSrc(clinic: Clinic): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    clinicMapsQuery(clinic)
  )}&output=embed`;
}