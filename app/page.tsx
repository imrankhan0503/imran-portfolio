import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { CvProvider } from "@/components/cv/CvContext";
import { getCvInfo } from "@/lib/cv";

export default function Home() {
  const { size } = getCvInfo();
  return (
    <CvProvider size={size}>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
      </main>
      <Contact />
    </CvProvider>
  );
}
