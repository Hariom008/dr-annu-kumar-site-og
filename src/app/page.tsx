import Header from "@/components/Header";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container" style={{ padding: "96px 40px" }}>
        <p style={{ fontFamily: "var(--font-label)", letterSpacing: "0.2em" }}>
          {site.doctor.city.toUpperCase()} · {site.doctor.yearsExperience} YEARS EXPERIENCE
        </p>
        <h1 style={{ fontSize: "clamp(56px, 9vw, 120px)", color: "var(--color-navy)" }}>
          {site.doctor.name}
        </h1>
        <p style={{ fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}>
          {site.doctor.title.toUpperCase()}
        </p>
      </main>
    </>
  );
}