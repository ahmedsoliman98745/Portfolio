import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Skills from './components/Skills.jsx'
import Spotlight from './components/Spotlight.jsx'
import Statement from './components/Statement.jsx'
import { ui } from './data.js'

function App() {
  return (
    <>
      {/* Ambient layers: spotlight behind the content, progress bar and grain above it. */}
      <Spotlight />
      <ScrollProgress />
      <div className="grain" aria-hidden="true" />

      <div className="site">
        <a href="#main-content" className="skip-link">
          {ui.skipToContent}
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Marquee />
          <Statement />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App
