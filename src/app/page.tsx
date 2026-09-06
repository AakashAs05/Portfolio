import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      {/* Decorative editorial column rules */}
      <div className="col-rules" aria-hidden="true">
        <div className="col-rules__inner">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <Navbar />

      <main className="relative z-10 overflow-hidden">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
