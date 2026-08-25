import Hero from "@/components/hero";
import Metrics from "@/components/metrics";
import About from "@/components/about";
import Experience from "@/components/experience";
import ProjectsSection from "@/components/projects-section";
import Skills from "@/components/skills";
import EngineeringFocus from "@/components/engineering-focus";
import Education from "@/components/education";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <About />
      <Experience />
      <ProjectsSection />
      <Skills />
      <EngineeringFocus />
      <Education />
      <Contact />
    </>
  );
}
