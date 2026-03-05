import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Stats from './components/Stats'
// import Services from './components/Services'
// import Testimonials from './components/Testimonials'
import Process from './components/Process'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Stats />
      {/* <Services /> */}
      {/* <Testimonials /> */}
      <Process />
      <CTA />
      <Footer />
    </>
  )
}

export default App
