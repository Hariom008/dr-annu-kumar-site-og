import Image from "next/image";
import type { PhotoSlot } from "@/data/site";

/**
 * One picture. With no `src` it shows the labelled pale-blue placeholder from the
 * design. With a `src` it shows the real image, cropped to the same shape.
 */
export default function PictureSlot({ label, ratio, src }: PhotoSlot) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: ratio,
        background: "var(--color-pale-blue)",
        color: "var(--color-navy)",
        overflow: "hidden",
      }}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "flex-end",
            padding: 12,
            fontSize: 11,
            letterSpacing: "0.12em",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}