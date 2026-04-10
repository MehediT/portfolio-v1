import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import WorkHistory from "@/components/WorkHistory";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Hero />
        <Expertise />
        <WorkHistory />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
