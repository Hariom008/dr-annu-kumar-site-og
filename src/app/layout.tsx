import type { Metadata } from "next";
import { Cormorant_Garamond, Josefin_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// next/font downloads these fonts at build time and serves them from our own
// site, so visitors' browsers never contact Google (faster and more private).
const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const josefin = Josefin_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Annu Kumar | Prosthodontist & Implantologist, Bangalore",
  description:
    "Dr. Annu Kumar, prosthodontist and implantologist in East Bangalore. Implants, dentures, veneers, crowns and maxillofacial prosthodontics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${josefin.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}