import React from 'react'
import Aboutme from './components/aboutme'
import Skills from './components/skills'
import Myprojects from './components/projects'
import Contactme from './components/contactme'
import './styles.css'


function App() {

  return (
    <>
      <nav>
        <div className="left">
          <a href="#n1">Rukhwith Thokala</a>
        </div>
        <div className="right">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i><span>LinkedIn</span>
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-github"></i><span>GitHub</span>
          </a>
          <a href="https://email.com" target="_blank" rel="noreferrer">
            <i className="fa-solid fa-envelope"></i><span>Email</span>
          </a>
        </div>
      </nav>

      <main>
      <Aboutme/>
      <Skills />
      <Myprojects/>
      <Contactme/>  
      </main>
    </>
  )
}

export default App
