import Hero from "./_components/Hero";
import About from "./_components/About";
import Skills from "./_components/Skills";
import Projects from "./_components/Projects";
import Exploring from "./_components/Exploring";
import Contact from "./_components/Contact";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Exploring />
      <Contact />
    </main>
  );
}
