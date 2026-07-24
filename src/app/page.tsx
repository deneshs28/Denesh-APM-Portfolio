import { AboutTeaser } from "@/components/sections/about-teaser";
import { ContactFooter } from "@/components/sections/contact-footer";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { WorkSection } from "@/components/sections/work-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <AboutTeaser />
      <ContactFooter />
    </>
  );
}
