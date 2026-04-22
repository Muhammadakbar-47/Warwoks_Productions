import { useState, useEffect } from "react";
import "./index.css"; 

import { NAV_LINKS} from "./data";
import Navbar from "./components/Navbar";    
import Hero from "./components/Hero";
import About from "./components/About";
import Service from "./components/Services";   
import Portofolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.toLowerCase());
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { 
          if (e.isIntersecting) setActiveSection(e.target.id); 
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Service />
      <Portofolio onOpenProject={setActiveProject} />
      <Contact />
      <Footer />
      {activeProject && (
        <ProjectModal 
          project={activeProject} 
          onClose={() => setActiveProject(null)} 
        />
      )}
    </>
  );
}