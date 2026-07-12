import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaGraduationCap } from "react-icons/fa";

export default function About() {
  return (
    <section
  id="about"
  className="relative bg-[#0F172A] py-24 px-6"
>
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
         className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight"
        >
          About <span className="text-blue-500">Me</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity:0,x:-50 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.8 }}
          >

           <h3 className="text-4xl font-bold mb-6 leading-tight">
                Passionate About Building
                <span className="block text-blue-500">
                  Modern Web Applications
                </span>
              </h3>

              <p className="text-gray-400 leading-8 text-lg">
                I'm Mohammed Taashif, a Computer Science Engineering student with a
                passion for creating modern, responsive, and user-friendly web
                applications.

                <br /><br />

                I enjoy turning ideas into real-world applications using React,
                Java, JavaScript, SQL, and modern web technologies while
                continuously improving my problem-solving and software development
                skills.
              </p>


              
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity:0,x:50 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.8 }}
            className="grid gap-6"
          >

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-blue-500 transition-all duration-300">

              <FaLaptopCode
                className="text-blue-500 text-4xl mb-4"
              />

              <h3 className="text-2xl font-bold">
                Web Development
              </h3>

              <p className="text-gray-400 mt-3">
                Building responsive websites with
                React, HTML, CSS and JavaScript.
              </p>

            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-blue-500 transition-all duration-300">

              <FaCode
                className="text-blue-500 text-4xl mb-4"
              />

              <h3 className="text-2xl font-bold">
                Programming
              </h3>

              <p className="text-gray-400 mt-3">
                Strong knowledge of Java,
                SQL, Data Structures and
                Object Oriented Programming.
              </p>

            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-blue-500 transition-all duration-300">

              <FaGraduationCap
                className="text-blue-500 text-4xl mb-4"
              />

              <h3 className="text-2xl font-bold">
                Education
              </h3>

              <p className="text-gray-400 mt-3">
                B.Tech Computer Science &
                Engineering at
                Geethanjali College of
                Engineering and Technology.
              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}