import { motion } from "framer-motion";
import { FaGraduationCap, FaBookOpen } from "react-icons/fa";

export default function Education() {
  return (
            <section
        id="education"
        className="relative py-24 bg-[#0F172A] px-6"
        >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight"
        >
          My <span className="text-blue-500">Education</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
         className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
        >
          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-3xl">
              <FaGraduationCap />
            </div>

            <div>
              <h3 className="text-3xl font-bold">
                B.Tech in Computer Science & Engineering
              </h3>

              <p className="text-blue-400 mt-2">
                2024 – 2028
              </p>
            </div>
          </div>

          <h4 className="text-2xl font-semibold mb-4">
            Geethanjali College of Engineering & Technology
          </h4>

          <p className="text-gray-300 leading-8">
            Currently pursuing a Bachelor's degree in Computer Science &
            Engineering with a strong interest in Full Stack Development,
            Java Programming, Data Structures & Algorithms, and modern web
            technologies.
          </p>

          <div className="mt-10">
            <h4 className="flex items-center gap-3 text-xl font-semibold mb-5">
              <FaBookOpen className="text-blue-500" />
              Relevant Coursework
            </h4>

            <div className="flex flex-wrap gap-4">
              {[
                "Data Structures",
                "Algorithms",
                "Java",
                "DBMS",
                "Operating Systems",
                "Computer Networks",
                "Software Engineering",
                "Web Technologies",
              ].map((course) => (
                <span
                  key={course}
                  className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}