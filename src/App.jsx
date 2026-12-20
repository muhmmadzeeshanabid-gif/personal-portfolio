import cvLinks from "./cvLinks.json";
import { useEffect, useState } from "react";
import Header from "./components/section/header/Header.jsx";
import Skills from "./components/section/Skills.jsx";
import Experience from "./components/section/experience/Experience.jsx";
import About from "./components/section/About.jsx";
import Projects from "./components/section/projects/Projects.jsx";
import Contact from "./components/section/contact/Contact.jsx";
import Footer from "./components/section/Footer.jsx";

const App = () => {
  const [viewCV, setViewCV] = useState(() => window.location.hash === "#cv");
  useEffect(() => {
    const update = () => {
      setViewCV(window.location.hash === "#cv");
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    if (viewCV) document.getElementById("cv")?.focus();
    else if (window.location.hash) {
      const id = window.location.hash.slice(1);
      document.getElementById(id === "skills" ? "skill" : id)?.scrollIntoView({ behavior: "instant" });
    }
  }, [viewCV]);

  if (viewCV) return (
    <main id="cv" tabIndex={-1} className="font-sora min-h-screen bg-zinc-100 pb-6 outline-none">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-2 p-3">
          <a href="#top" className="font-semibold text-sm hover:underline">← Portfolio</a>
          <a className="font-semibold underline underline-offset-4 text-sm" href="/Zeeshan-Abid-CV.html" download="Zeeshan-Abid-CV.html">Save Web CV</a>
          <a className="action" href="/Zeeshan_CV.pdf" download="Muhammad_Zeeshan_Abid_CV.pdf">Download PDF</a>
        </div>
        <h1 className="sr-only">Muhammad Zeeshan Abid — Frontend Web Developer CV</h1>
        <div className="relative">
        <img src="/cv-preview.svg" className="w-full bg-white shadow-sm" alt="Muhammad Zeeshan Abid’s one-page CV. Download the PDF for selectable text and project links." />
          {cvLinks.map(({ name, url, style }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} style={style} className="absolute hover:bg-black/10 focus-visible:outline-2" />
          ))}
        </div>
      </div>
    </main>
  );

  return (
    <div className="font-sora">
      <Header />
      <Projects />
      <Skills />
      <Experience />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
