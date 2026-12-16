import { usePageMotion } from "./hooks/usePageMotion";
import Sky from "./components/sky/Sky";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Projects from "./components/Projects";
import HowIBuild from "./components/HowIBuild";
import Toolbox from "./components/Toolbox";
import Education from "./components/Education";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  usePageMotion();

  return (
    <>
      <a className="skip pill solid" href="#work">Skip to Content</a>
      <Sky />
      <Nav />
      <main className="wrap" id="top">
        <Hero />
        <Work />
        <Projects />
        <HowIBuild />
        <Toolbox />
        <Education />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
