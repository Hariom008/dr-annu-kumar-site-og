import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoColumns from "@/components/PhotoColumns";
import TreatmentsMarquee from "@/components/TreatmentsMarquee";
import About from "@/components/About";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import SmileGallery from "@/components/SmileGallery";
import Clinics from "@/components/Clinics";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";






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
        <TreatmentsGrid />
        <SmileGallery />
        <Clinics /> 
        <Reviews />
        <Faq />
        <BookingForm />
        <Footer />
      </main>
    </>
  );
}