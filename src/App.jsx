import './App.css'
import About from './components/About/About.jsx'
import Contact from './components/ContactMe/Contact.jsx'
import Experience from './components/Experiences/Experience.jsx'
import Home from './components/Home/Home.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Projects from './components/Projects/Project.jsx'
import Resume from './components/Resume/Resume.jsx'

function App() {
  return (
   <>
    <Navbar />
    <Home />
    <About />
    <Experience />
    <Projects />
    <Resume />
    <Contact />
   </>
  )
}

export default App
