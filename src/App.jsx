import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIDo from "./components/WhatIDo";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return (
    <main className="bg-[#131313] text-[#e5e2e1] overflow-hidden">

      <Navbar />

      <Hero />

      <About />

      <WhatIDo />

      <Projects />

      <Education />

      <Contact />

    </main>
  );
}

export default App;