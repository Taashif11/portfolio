import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { animateScroll as scroll } from "react-scroll";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Logo */}

          <div>
            <h2 className="text-3xl font-bold">
              Mohammed <span className="text-blue-500">Taashif</span>
            </h2>

            <p className="text-gray-400 mt-2">
              Full Stack Developer
            </p>
          </div>

          {/* Navigation */}

          <div className="flex gap-6 text-gray-300">

            <a href="#home" className="hover:text-blue-500">
              Home
            </a>

            <a href="#about" className="hover:text-blue-500">
              About
            </a>

            <a href="#skills" className="hover:text-blue-500">
              Skills
            </a>

            <a href="#education" className="hover:text-blue-500">
              Education
            </a>

            <a href="#contact" className="hover:text-blue-500">
              Contact
            </a>

          </div>

          {/* Social */}

          <div className="flex gap-4">

            <a
              href="https://github.com/Taashif11"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-taashif-0a555933b/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 transition"
            >
              <FaLinkedin />
            </a>

            <button
              onClick={() => scroll.scrollToTop()}
              className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 transition"
            >
              <FaArrowUp className="mx-auto" />
            </button>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Mohammed Taashif. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}