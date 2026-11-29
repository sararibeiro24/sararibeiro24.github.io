import React, { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Build from "./components/Build";
import Education from "./components/Education";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Languages from "./components/Languages";
import Volunteering from "./components/Volunteering";
import Socials from "./components/Socials";
import Activities from "./components/Activities";
import Footer from "./components/Footer";
import VibingWidget from "./components/VibingWidget";
import AiAssistant from "./components/AiAssistant";
import { LocaleProvider } from "./locale";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedActivity(null);
      }
    };

    if (selectedProject || selectedActivity) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedProject, selectedActivity]);

  return (
    <LocaleProvider>
      <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-200">
        <NavBar />
        <main>
          <Hero />
          <Build />
          <Education />
          <Experience />
          <Projects onSelect={setSelectedProject} />
          <ProjectModal
            project={selectedProject || selectedActivity}
            onClose={() => {
              setSelectedProject(null);
              setSelectedActivity(null);
            }}
          />
          <Activities onSelect={setSelectedActivity} />
          <Skills />
          <Languages />
          <Volunteering />
          <Socials />
        </main>
        <Footer />
        <VibingWidget />
        <AiAssistant />
      </div>
    </LocaleProvider>
  );
}
