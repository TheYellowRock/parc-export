import { ContactSection } from "@/components/sections/contact-section";
import { Hero } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { MarqueeTicker } from "@/components/sections/marquee-ticker";
import { Navbar } from "@/components/sections/navbar";
import { SiteFooter } from "@/components/sections/site-footer";
import { SplitImageSection } from "@/components/sections/split-image-section";
import { StatementSection } from "@/components/sections/statement-section";
import { ValuePropsSection } from "@/components/sections/value-props-section";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <MarqueeTicker />
      <StatementSection />
      <ValuePropsSection />
      <HowItWorksSection />
      <SplitImageSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
