import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import MenuPreview from "@/components/sections/MenuPreview";
import Gallery from "@/components/sections/Gallery";
import VibeSection from "@/components/sections/VibeSection";
import Testimonials from "@/components/sections/Testimonials";
import Location from "@/components/sections/Location";
import ReservationCTA from "@/components/sections/ReservationCTA";
import { getLocalBusinessSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      {/* Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLocalBusinessSchema()),
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <Experience />
        <MenuPreview />
        <Gallery />
        <VibeSection />
        <Testimonials />
        <ReservationCTA />
        <Location />
      </main>

      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-0 w-full px-6 z-40 md:hidden">
        <a
          href="#reserve"
          className="flex items-center justify-center w-full py-4 text-brand-white font-sans uppercase tracking-[0.2em] text-sm shadow-2xl backdrop-blur-md bg-brand-olive/90"
        >
          Reserve a Table
        </a>
      </div>
    </>
  );
}
