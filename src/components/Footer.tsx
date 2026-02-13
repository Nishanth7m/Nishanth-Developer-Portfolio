// In ./components/Footer.tsx

import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    // CHANGE: Added `relative z-20` to lift the footer above other page elements.
    <footer className="relative z-20 bg-slate-900/50 border-t border-slate-700/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Name and Tagline */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white">Nishanth</h3>
          <p className="text-sm text-gray-400 mt-1">
            Specializing in full-stack development and creative digital design.
          </p>
        </div>

        {/* Right Side: Copyright and Socials */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <p className="text-sm text-gray-400">
            © 2025 Nishanth. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2">
            <a 
              href="https://www.linkedin.com/in/nishanthcoder" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-slate-600 text-gray-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a 
              href="https://github.com/Nishanth7m"
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-slate-600 text-gray-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>

        </div>
        
      </div>
    </footer>
  );
};

export default Footer;