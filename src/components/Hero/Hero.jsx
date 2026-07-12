import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-blue-400 text-lg mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-black leading-none">
            Mohammed

            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Taashif
            </span>
          </h1>

          <div className="text-2xl md:text-3xl font-semibold mt-8 h-12">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Java Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="text-gray-400 text-lg mt-8 leading-8 max-w-xl">
            Passionate about building responsive,
            modern and scalable web applications
            using React, Java and modern web
            technologies.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="/resume.pdf"
              download="Mohammed_Taashif_Resume.pdf"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,.5)] transition-all duration-300"
            >
              Resume
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-500/10 transition-all duration-300"
            >
              Contact Me
            </a>

          </div>

          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/Taashif11"
              target="_blank"
              rel="noreferrer"
              className="text-3xl hover:text-blue-500 transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-taashif-0a555933b/"
              target="_blank"
              rel="noreferrer"
              className="text-3xl hover:text-blue-500 transition duration-300"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 w-full max-w-md">

            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>

            <p className="text-blue-400">
              &lt;developer /&gt;
            </p>

            <h2 className="text-3xl font-bold mt-4">
              Mohammed Taashif
            </h2>

            <p className="text-gray-400 mt-5 leading-7">
              Building clean, responsive and scalable web applications.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              {["React", "Java", "SQL", "Git"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20"
                >
                  {tech}
                </span>
              ))}

            </div>

            <div className="mt-8 flex items-center gap-3">

              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

              <span className="text-green-400">
                Available for Opportunities
              </span>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}