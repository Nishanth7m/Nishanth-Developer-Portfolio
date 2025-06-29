
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import GradientBlobs from "@/components/GradientBlobs";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: [
        { name: "React", level: 95, color: "from-blue-400 to-blue-600" },
        { name: "TypeScript", level: 90, color: "from-blue-500 to-indigo-600" },
        { name: "Next.js", level: 85, color: "from-gray-400 to-gray-600" },
        { name: "Tailwind CSS", level: 92, color: "from-cyan-400 to-cyan-600" },
        { name: "Framer Motion", level: 80, color: "from-purple-400 to-purple-600" },
        { name: "Three.js", level: 75, color: "from-green-400 to-green-600" },
      ]
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: [
        { name: "Node.js", level: 90, color: "from-green-400 to-green-600" },
        { name: "Express", level: 88, color: "from-gray-400 to-gray-600" },
        { name: "PostgreSQL", level: 85, color: "from-blue-400 to-blue-600" },
        { name: "MongoDB", level: 82, color: "from-green-500 to-green-700" },
        { name: "Redis", level: 78, color: "from-red-400 to-red-600" },
        { name: "GraphQL", level: 75, color: "from-pink-400 to-pink-600" },
      ]
    },
    {
      title: "Tools & DevOps",
      icon: "🛠️",
      skills: [
        { name: "Docker", level: 85, color: "from-blue-400 to-blue-600" },
        { name: "AWS", level: 80, color: "from-orange-400 to-orange-600" },
        { name: "Git", level: 95, color: "from-orange-500 to-red-600" },
        { name: "CI/CD", level: 75, color: "from-purple-400 to-purple-600" },
        { name: "Kubernetes", level: 70, color: "from-blue-500 to-indigo-600" },
        { name: "Terraform", level: 72, color: "from-purple-500 to-purple-700" },
      ]
    },
    {
      title: "Soft Skills",
      icon: "🧠",
      skills: [
        { name: "Problem Solving", level: 95, color: "from-yellow-400 to-yellow-600" },
        { name: "Team Leadership", level: 88, color: "from-blue-400 to-blue-600" },
        { name: "Communication", level: 90, color: "from-green-400 to-green-600" },
        { name: "Project Management", level: 85, color: "from-purple-400 to-purple-600" },
        { name: "Mentoring", level: 82, color: "from-pink-400 to-pink-600" },
        { name: "Adaptability", level: 92, color: "from-cyan-400 to-cyan-600" },
      ]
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
              Skills
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and professional capabilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 h-full">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <span className="text-3xl mr-3">{category.icon}</span>
                    <h2 className="text-2xl font-bold text-white">{category.title}</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 
                        }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                          <span className="text-gray-400 text-sm">{skill.level}%</span>
                        </div>
                        
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ 
                              duration: 1, 
                              delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                              ease: "easeOut"
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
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

export default Skills;
