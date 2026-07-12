import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMysql } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-500" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-400" },
  { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
  { name: "React", icon: <FaReact />, color: "text-cyan-400" },
  { name: "Java", icon: <FaJava />, color: "text-red-500" },
  { name: "MySQL", icon: <SiMysql />, color: "text-blue-500" },
  { name: "Git", icon: <FaGitAlt />, color: "text-orange-600" },
  { name: "GitHub", icon: <FaGithub />, color: "text-white" },
];

export default function Skills() {
  return (
        <section
        id="skills"
        className="relative py-24 bg-[#0B1120] px-6"
      >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight"
        >
          My <span className="text-blue-500">Skills</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity:0, y:40 }}
              whileInView={{ opacity:1, y:0 }}
              transition={{ delay:index*0.08 }}
              whileHover={{ scale:1.05 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >

              <div className="flex items-center justify-between mb-4">

                <div className={`text-4xl ${skill.color}`}>
                  {skill.icon}
                </div>

                    <h3 className="mt-5 text-lg font-semibold">
                      {skill.name}
                    </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}