import React from 'react'
import { useState } from 'react';
function Contactme()
{
  const [name, setName] = useState('');  
  const [message, setMessage] = useState('');  
  const [email, setEmail] = useState('');  

    return(
        <section id="c1" className="contact-me-section">
          <h2>Contact Me</h2>
          <div className="contact-me-container">
            <div className="text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus perferendis dolor ratione magni deserunt est optio alias fugit velit, officiis accusamus voluptatum adipisci minus assumenda voluptatem atque necessitatibus iste autem?*2
            </div>
            <form>
              <label htmlFor="name">Name</label> 
              <input type="text" id="name" name="name" 
              placeholder="Enter your Name" value={name}
              onBlur={(e) => {setName(e.target.value);
              }}/>
              
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" 
              placeholder="Enter your Email" value={email}
              onBlur={(e) => {setEmail(e.target.value);
              }}/>


              <label htmlFor="message">Message</label>
              <textarea id="message" cols={30} rows={10} name="message" 
              placeholder="Enter your message" value={message}
              onBlur={(e) => {setMessage(e.target.value);}}/>
              
              <button type="submit">Submit</button>
            </form>
          </div>
        </section>
    )
}
export default Contactme;