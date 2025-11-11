import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import About from "./Components/About";
import Contact from "./Components/Contact";
import ScrollTop from "./Components/ScrollTop";
import ProjectCounter from "./Components/ProjectCounter";
import Experience from "./Components/Experience";
import WhatsappButton from "./Components/WhatsappButton";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply or remove dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500">
      {/* Navbar Component */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <ProjectCounter />
      <About />
      <Contact />
      <ScrollTop />
      <WhatsappButton /> 
    </div>
  );
}

export default App;
