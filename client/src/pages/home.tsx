import Hero from "./hero";
import FeaturedCollection from "./FeaturedCollection";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import AboutSection from "./AboutSection";
import InstagramSection from "./InstagramSection";
import ContactSection from "./ContactSection";

export default function Home() {
  return (
    <main className="bg-[#0F0F0F]">
      <Hero />
      <FeaturedCollection />
      <AboutSection />
      <WhyChooseUs />
      <Testimonials />
      <InstagramSection />
      <ContactSection />
    </main>
  );
}
