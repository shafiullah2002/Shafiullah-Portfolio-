import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Architecture from "./Components/Architecture";
import Services from "./Components/Services";
import Statistics from "./Components/Statistics";
import TechnologyCloud from "./Components/TechnologyCloud";
import Education from "./Components/Education";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import ScrollTop from "./Components/ScrollTop";
import WhatsappButton from "./Components/WhatsappButton";

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.16),_transparent_25%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Architecture />
        <Services />
        <Statistics />
        <TechnologyCloud />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <WhatsappButton />
    </div>
  );
}

export default App;
