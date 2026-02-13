// In src/App.tsx

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navigation from "./components/Navigation";
import ParticleBackground from "./components/ParticleBackground";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Education from "./components/Education"; // 1. Import the Education component
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <div className="bg-slate-900 min-h-screen relative overflow-x-hidden">
        <ParticleBackground />
        <Navigation />
        
        {/* Your page sections */}
        <div id="hero">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        {/* 2. Add the Education component here */}
        <div id="education">
          <Education />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="contact">
          <Contact />
        </div>
        
        <Footer />
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
