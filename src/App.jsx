import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import ScrollProgress from "./components/ScrollProgress";
import BackgroundEffects from "./components/BackgroundEffects";
import CursorGlow from "./components/CursorGlow";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="bg-[#0B1120] text-white min-h-screen">

  <BackgroundEffects />
  <CursorGlow />
  <ScrollProgress />

  <Navbar />
  <Hero />
  <About />
  <Skills />
  <Education />
  <Experience />
  <Contact />
  <Footer />
</div>
  );
}