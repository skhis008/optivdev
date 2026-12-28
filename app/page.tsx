import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Pillars } from "@/components/sections/Pillars";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Seo } from "@/components/sections/Seo";
import { Pricing } from "@/components/sections/Pricing";
import { About } from "@/components/sections/About";
import { WhyUs } from "@/components/sections/WhyUs";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Pillars />
      <TechStack />
      <Projects />
      <Process />
      <Seo />
      <Pricing />
      <About />
      <WhyUs />
      <Faq />
      <Contact />
    </>
  );
}
