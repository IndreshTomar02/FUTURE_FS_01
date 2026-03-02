import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import SystemDesign from "@/components/SystemDesign";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background pt-20">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <SystemDesign />
      <Contact />
    </main>
  );
}
