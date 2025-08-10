import React from 'react'

function Aboutme(){

    return(

    <section id="n1" className="about-me-section">
          <div className="about-me">
            <h2>Hi, I'm Rukhwith Thokala</h2>
            <p>
              I'm a software engineer with a passion for building web applications and mobile apps. I'm a quick learner and I'm always looking to improve my skills.
            </p>
            <div>
              <a href="#s1">
                <i className="fa-solid fa-code"></i>
                <span>skills</span>
              </a>
              <a href="#t1">
                <i className="fa-solid fa-pen"></i>
                <span>Projects</span>
              </a>
              <a href="#c1">
                <i className="fa-solid fa-envelope"></i>
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          <div className="my-pic">
            <img src="/pic.jpeg" alt="My Picture" />
          </div>
        </section>

    )
}
export default Aboutme;