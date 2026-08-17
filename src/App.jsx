import { MotionConfig } from 'framer-motion'
import { LightboxProvider } from './context/LightboxContext.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Certificates from './components/Certificates.jsx'
import Feedback from './components/Feedback.jsx'
import Conferences from './components/Conferences.jsx'
import Footer from './components/Footer.jsx'
import Lightbox from './components/Lightbox.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <LightboxProvider>
        <Nav />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Certificates />
          <Feedback />
          <Conferences />
        </main>
        <Footer />
        <Lightbox />
      </LightboxProvider>
    </MotionConfig>
  )
}
