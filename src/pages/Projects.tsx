import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight } from "lucide-react";
import GradientBlobs from "@/components/GradientBlobs";

const Projects = () => {
  const projects = [
    {
      title: "Full-Stack Bug Tracking System",
      description:
        "Engineered a full-stack, real-time bug tracking application using React and Firebase, featuring role-based authentication and file storage.",
      image:
        "https://i.ibb.co/hRZ4jzYH/de7be444ec12ba707e5cc060f81e5673.jpg?auto=format&fit=crop&w=800&q=80",
      tech: ["React.js", "Vite", "Tailwind CSS", "Firebase (Authentication, Firestore, Storage)"],
      category: "Developer Tool",
      link: "https://fullstack-bug-tracker.web.app/",
    },
    {
      title: "LoveBugOnline Dating Playform",
      description:
        "Full-stack Finding the match by Swiping with React, Node.js, and PostgreSQL",
      image:
        "https://i.ibb.co/nqx7nmct/alexander-sinn-Kg-Lt-FCgf-C28-unsplash.jpg?auto=format&fit=crop&w=800&q=80",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
      category: "Full-Stack",
      link: "https://wondrous-dodol-f11ece.netlify.app",
    },
    {
      title: "Movie Ticket Booking Platform",
      description:
        "Complete web application for selecting movies,seats,confirming bookings.",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      tech: ["JavaScript", "Bootstrap", "Firebase", "Github"],
      category: "Full-Stack",
      link: "https://www.linkedin.com/posts/nishanthcoder_learnwithguvi-skillup-appdevelopment-activity-7256291359676866560-BBlX?utm_source=share&utm_medium=member_android&rcm=ACoAAEZE9O0BGcP8gxXox_pRUJrkjjYBu5ir37w",
    },
    {
      title: "3D Animated Video",
      description:
        "Animated a 3d Video for my college culturals using After Effects and Premier Pro.",
      image:
        "https://i.ibb.co/dJB7mz2g/sanjeev-nagaraj-u4bv-BOOp-ZB4-unsplash.jpg?auto=format&fit=crop&w=800&q=80",
      tech: ["After Effects", "Premier Pro", "Davinci-Resolve"],
      category: "Video Animations",
      link: "https://drive.google.com/file/d/1FcN_1jkeI_A_SES_XcIdoS_jZPqNXort/view?usp=sharing",
    },
    {
      title: "3D Logo Animation",
      description: "Interactive 3D Animated Logo For my college culturals.",
      image:
        "https://i.ibb.co/wFryqhF1/rubaitul-azad-gq-B5-Vtp-Hz-D0-unsplash.jpg?auto=format&fit=crop&w=800&q=80",
      tech: ["After Effects", "Premier Pro", "Illustrator"],
      category: "3D Logo",
      link: "https://drive.google.com/file/d/18Wl4VjfF-SIrqVKB9_4f2zsLezwleJ_d/view?usp=sharing",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-24 pb-12 relative"
    >
      <GradientBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of my latest work and creative solutions across various
            technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 overflow-hidden h-full hover:border-blue-500/50 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-slate-700/50 text-gray-300 px-2 py-1 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white w-full"
                      >
                        <ArrowRight className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </a>
                    <a
                      href="https://github.com/dashboard"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-gray-300 hover:bg-slate-700"
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
