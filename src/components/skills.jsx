import React from 'react'

function Skills() {
    return(
        <section id="s1" className="skills-section">
        <h2>Skills</h2>
        <div className="text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis doloribus rem architecto facilis incidunt inventore iusto, odit laboriosam esse labore. Mollitia veniam sed, rem fugit aperiam vitae dolorem ipsa expedita.
        </div>
        <div className="skills">
          <div className="skill">
            <i className="fa-brands fa-html5"></i>
            <span>HTML</span>
          </div>
          <div className="skill">
            <i className="fa-brands fa-css3-alt"></i>
            <span>CSS</span>
          </div>
          <div className="skill">
            <i className="fa-solid fa-database"></i>
            <span>SQL</span>
          </div>
          <div className="skill">
            <i className="fa-brands fa-python"></i>
            <span>Python</span>
          </div>
        </div>
      </section>

    )
}

export default Skills;