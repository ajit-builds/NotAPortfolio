import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";
import { About } from "./sections/About.jsx";
import { Contact } from "./sections/Contact.jsx";
import { Explorations } from "./sections/Explorations.jsx";
import { Hero } from "./sections/Hero.jsx";
import { Projects } from "./sections/Projects.jsx";
import { Skills } from "./sections/Skills.jsx";
import { Timeline } from "./sections/Timeline.jsx";
import { useLenis } from "./hooks/useLenis.js";

export default function App() {
  useLenis();

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white selection:bg-violet/40">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Explorations />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
