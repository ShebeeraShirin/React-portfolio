
import './App.css'
import About from './components/About'
import AddOnCourse from './components/AddOnCourse'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Project from './components/Project'
import Skills from './components/Skills'


function App() {
  

  return (
    <>
   
     <Navbar/>
     <Hero/>
     <About/>
     <Education/>
      <AddOnCourse/>
      <Skills/>
     {/* <Project/> */}
     <Contact/>
     <Footer/>
      
    </>
  )
}

export default App
