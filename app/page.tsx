import Hero from "@/components/custom/Hero";
import Experience from "@/components/custom/Experience";
import Projects from "@/components/custom/Projects";
import Skills from "@/components/custom/Skills";
import About from "@/components/custom/About";
import Contact from "@/components/custom/Contact";

/** Portfolio home page — all sections composed in order. */
export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
