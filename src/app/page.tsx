import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoColumns from "@/components/PhotoColumns";
import TreatmentsMarquee from "@/components/TreatmentsMarquee";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero>
          <PhotoColumns />
        </Hero>
        <TreatmentsMarquee />
      </main>
    </>
  );
}