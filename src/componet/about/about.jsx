import React from 'react'
import myimg from '../../pictures/person.png'

export default function About() {
  return (
    <div>
          <div className="main">
            <div className="container d-flex align-items-center justify-content-between" style={{ height: "100vh" }}>
              <div className="left">
                <img className='person  ' src={myimg} alt="Marc Amgad" />
                
              </div>
              <div className="right d-flex align-items-center justify-content-center ">
                <h1>Hi, I'm <span className='text-info'>John Doe</span></h1>
                <p>Front-end Developer / UI Designer</p>
                <a href="#"><i className="fa-solid fa-file"></i></a>
                <a href="https://github.com/marc122005" target='blank'><i className="fa-brands fa-github"></i></a>
                <a href="https://www.linkedin.com/in/marc-amgad-7b23452b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='blank'><i className="fa-brands fa-linkedin-in"></i></a>
                <div className="blackcross"></div>
              </div>
            </div>
          </div>
          
        </div>
  )
}
