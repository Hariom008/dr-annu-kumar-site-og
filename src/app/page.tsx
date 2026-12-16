import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoColumns from "@/components/PhotoColumns";
import TreatmentsMarquee from "@/components/TreatmentsMarquee";
import About from "@/components/About";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero>
          <PhotoColumns />
        </Hero>
        <TreatmentsMarquee />
        <About />
      </main>
    </>
  );
}