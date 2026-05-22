import { ContactSection } from "@/components/sections/contact-section";
import { Hero } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { Navbar } from "@/components/sections/navbar";
import { SiteFooter } from "@/components/sections/site-footer";
import { SplitImageSection } from "@/components/sections/split-image-section";
import { ValuePropsSection } from "@/components/sections/value-props-section";

export default function Home() {
  return (
    <main className="bg-[#f5f2ec]">
      <Navbar />
      <Hero />
      <HowItWorksSection />
      <SplitImageSection />
      <ValuePropsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
