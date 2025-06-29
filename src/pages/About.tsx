
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import GradientBlobs from "@/components/GradientBlobs";

const About = () => {
  const stats = [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "50+" },
    { label: "Technologies Mastered", value: "20+" },
    { label: "Client Satisfaction", value: "100%" },
  ];

  const facts = [
    "🚀 Passionate about emerging technologies",
    "🎨 Love creating pixel-perfect designs",
    "⚡ Performance optimization enthusiast",
    "🧠 Always learning new frameworks",
    "🌍 Remote work advocate",
    "☕ Coffee-powered coding sessions",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-24 pb-12 relative"
    >
      <GradientBlobs />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover my journey, skills, and what drives me to create exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 h-full">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">My Story</h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Hello! I'm a passionate full-stack developer with over 5 years of experience 
                    crafting digital solutions that make a difference. My journey began with a 
                    curiosity about how websites work, which evolved into a deep love for creating 
                    seamless user experiences.
                  </p>
                  <p>
                    I specialize in modern web technologies, with expertise in React, Node.js, 
                    and cloud platforms. I believe in writing clean, maintainable code and 
                    staying up-to-date with the latest industry trends and best practices.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring new technologies, contributing 
                    to open-source projects, or sharing knowledge with the developer community.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Quick Stats</h2>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        {stat.value}
                      </div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Fun Facts</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {facts.map((fact, index) => (
                    <motion.div
                      key={fact}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="text-gray-300 text-sm bg-slate-700/30 rounded-lg p-3 hover:bg-slate-700/50 transition-colors"
                    >
                      {fact}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
