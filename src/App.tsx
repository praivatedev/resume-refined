import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import './App.css'
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div id="top" className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />

        <section id="projects" className="scroll-mt-20 py-3">
          <h2 className="text-3xl font-bold">Projects</h2>
          <Projects />
        </section>

        <section id="skills" className="scroll-mt-20 py-3">
          <h2 className="text-3xl font-bold">Skills</h2>

          <Skills />
        </section>

        <section id="about" className="scroll-mt-20 py-3">
          <h2 className="text-3xl font-bold">About</h2>

          <About />
        </section>

        <section id="contact" className="scroll-mt-20 py-3">
          <h2 className="text-3xl font-bold">Contact</h2>
          <Contact />
        </section>
      </main >
      <Footer />
    </div >
  );
}

export default App;
