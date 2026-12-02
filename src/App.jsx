import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Hobby from './components/Hobby.jsx'
import Materi from './components/Materi.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Hobby />
        <Materi />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
