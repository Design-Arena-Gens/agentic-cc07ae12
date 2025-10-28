import { HeroSection } from "@/components/hero-section";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectsGrid } from "@/components/project-card";
import { TestimonialsSection } from "@/components/testimonials-section";
import { BlogSection } from "@/components/blog-section";
import { ContactCta } from "@/components/contact-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SkillsSection />
      <ExperienceTimeline />
      <ProjectsGrid />
      <TestimonialsSection />
      <BlogSection />
      <ContactCta />
    </>
  );
}
