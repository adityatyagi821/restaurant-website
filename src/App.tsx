import { AboutUs } from "@/components/AboutUs";
import { Amenities } from "@/components/Amenities";
import { CallButton } from "@/components/CallButton";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PopularDishes } from "@/components/PopularDishes";
import { Reviews } from "@/components/Reviews";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <PopularDishes />
        <Gallery />
        <Reviews />
        <AboutUs />
        <Amenities />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <CallButton />
    </>
  );
}
