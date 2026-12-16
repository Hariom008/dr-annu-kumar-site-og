import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoColumns from "@/components/PhotoColumns";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero>
          <PhotoColumns />
        </Hero>
      </main>
    </>
  );
}