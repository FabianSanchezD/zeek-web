import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CommunitySection from "./components/CommunitySection";
import ResourcesSection from "./components/ResourcesSection";
import EventsSection from "./components/EventsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CommunitySection />
      <ResourcesSection />
      <EventsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
