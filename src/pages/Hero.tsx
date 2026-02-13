// In ./pages/Hero.tsx - Final Version with all four buttons

import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Mail,
  Link,
  Clock,
  Code,
  Brush,
  Video,
  Linkedin, // Make sure Linkedin is imported
} from "lucide-react";
import { Button } from "@/components/ui/button";
import GradientBlobs from "@/components/GradientBlobs";
import React, { useEffect, useRef } from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const Hero = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const [text] = useTypewriter({
    words: [
      "A Full Stack Developer",
      "A Passionate Problem Solver",
      "A Tech Enthusiast",
    ],
    loop: true,
    typeSpeed: 100,
    deleteSpeed: 80,
    delaySpeed: 2000,
  });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
    };
    card.addEventListener("mousemove", handleMouseMove);
    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) aboutSection.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) projectsSection.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center relative pt-20"
    >
      <GradientBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="text-center lg:text-left">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            <span className="block pb-2">Hello, I'm</span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              NISHANTH
            </span>
          </motion.h1>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-300 mb-6 leading-relaxed font-semibold h-10"
          >
            I am{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {text}
            </span>
            <Cursor cursorStyle="|" />
          </motion.h2>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-400 md:text-lg mb-8 leading-relaxed max-w-xl"
          >
            As an Electronics and Communication Engineering student, I'm a
            passionate full-stack developer who builds clean, user-centric
            applications with the MERN stack. I thrive on solving real-world
            problems through code and constantly explore new technologies.
          </motion.p>

          {/* START: Button section updated to include all four buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={scrollToProjects}
            >
              View My Work
              <ArrowDown className="ml-2 h-4 w-4" />
            </Button>
            
            <a
              href="https://drive.google.com/file/d/1M51hTnhDbowrGbaCgcABmTs8vm7YuP4M/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-400 text-gray-400 hover:bg-gray-400 hover:text-slate-900 transition-all duration-300 w-full"
              >
                <Download className="mr-2 h-4 w-4" />
                My Resume
              </Button>
            </a>

            <a
              href="https://www.linkedin.com/in/nishanthcoder"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 w-full"
              >
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </Button>
            </a>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 transition-all duration-300"
              onClick={scrollToContact}
            >
              <Mail className="mr-2 h-4 w-4" />
              Let's Connect
            </Button>
          </motion.div>
          {/* END: Button section */}
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex justify-center items-stretch"
        >
          <div
            ref={cardRef}
            className="card-glow-effect w-full max-w-md rounded-lg border border-purple-500/20 bg-slate-900/50 p-6 text-center text-white backdrop-blur-sm"
          >
            <div>
              <div className="relative -mt-20 h-28 rounded-xl bg-grid-pattern bg-cover bg-center">
                <div className="absolute right-4 top-4 text-3xl text-purple-400">
                  &lt;/&gt;
                </div>
              </div>
              <div className="relative mx-auto -mt-12 h-24 w-24 overflow-hidden rounded-full border-4 border-purple-500">
                <img src="/nishanth.png" alt="Nishanth" />
              </div>
            </div>
            <div className="flex flex-col flex-grow justify-between pt-4">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Nishanth
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Full Stack Developer | Graphic Designer
                </p>
              </div>
              <div className="my-6 flex items-center justify-center gap-2 rounded-lg bg-slate-800/60 p-3 text-sm text-slate-300">
                <Clock size={16} />
                <span>1+ Years Learning Experience</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-800/60 p-2.5 transition-colors hover:border-blue-500/50">
                  <Code size={16} className="text-blue-400" />
                  <span>React</span>
                </div>
                <div className="flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-800/60 p-2.5 transition-colors hover:border-blue-500/50">
                  <Code size={16} className="text-green-400" />
                  <span>MongoDB</span>
                </div>
                <div className="flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-800/60 p-2.5 transition-colors hover:border-blue-500/50">
                  <Brush size={16} className="text-sky-400" />
                  <span>Graphic Designer</span>
                </div>
                <div className="flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-800/60 p-2.5 transition-colors hover:border-blue-500/50">
                  <Video size={16} className="text-fuchsia-400" />
                  <span>After Effects</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400 cursor-pointer hover:text-white transition-colors"
          onClick={scrollToNext}
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Hero;