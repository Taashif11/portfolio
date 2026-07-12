import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link } from "react-scroll";

const links = [
  "Home",
  "About",
  "Skills",
  "Education",
  "Experience",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0b1120]/70 backdrop-blur-lg border-b border-white/10">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          offset={-70}
          className="cursor-pointer text-2xl font-extrabold"
        >
          <span className="text-white">Mohammed </span>
          <span className="text-blue-500">Taashif</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white">

          {links.map((item) => (

            <li key={item}>

              <Link
                to={item.toLowerCase()}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                activeClass="text-blue-500"
                className="cursor-pointer relative transition-all duration-300 hover:text-blue-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </Link>

            </li>

          ))}

        </ul>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="hidden md:block px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,.45)] transition-all duration-300 text-white font-medium"
        >
          Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#111827] border-t border-white/10">

          <ul className="flex flex-col p-6 gap-5 text-white">

            {links.map((item) => (

              <Link
                key={item}
                to={item.toLowerCase()}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                onClick={() => setOpen(false)}
                activeClass="text-blue-500"
                className="cursor-pointer hover:text-blue-400 transition"
              >
                {item}
              </Link>

            ))}

            <a
              href="/resume.pdf"
              download
              className="mt-3 px-5 py-3 rounded-full bg-blue-600 text-center hover:bg-blue-500 transition"
            >
              Download Resume
            </a>

          </ul>

        </div>
      )}
    </header>
  );
}