import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import Expertise from "./Components/Expertise"
import Experience from "./Components/Experience"
import Certifications from "./Components/Certifications"
import Projects from "./Components/Projects"
import Papers from "./Components/Papers"
import About from "./Components/About"
import Education from "./Components/Education"
import Skills from "./Components/Skills"
import Art from "./Components/Art"

function App() {
  return (
    <main className="min-h-screen bg-[#F3F1EB]">
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Education />
      <Skills />
      <Certifications />
      <Projects />
      <Papers />
      <Art />
      
      
    </main>
  )
}

export default App