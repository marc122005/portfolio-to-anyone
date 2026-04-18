import React from 'react'
import myimg from '../../pictures/person.png'
import './home.css'
import TextType from '../text/text';
export default function Home() {
  return (
    <div>
      <div className="main">
        <div className="container d-flex align-items-center justify-content-between" style={{ height: "100vh" }}>
          <div className="left">
            <h1><TextType
              text={["Hello ", "I'm Marc!", "Welcome to my portfolio!"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="_"
              texts={["Welcome to React Bits! Good to see you!", "Build some amazing experiences!"]}
              deletingSpeed={50}
              variableSpeedEnabled={false}
              variableSpeedMin={60}
              variableSpeedMax={120}
              cursorBlinkDuration={0.5}
            /></h1>
            <p>Front-end Developer / UI Designer</p>
            <a href="#"><i className="fa-solid fa-file"></i></a>
            <a href="https://github.com/marc122005" target='blank'><i className="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/in/marc-amgad-7b23452b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='blank'><i className="fa-brands fa-linkedin-in"></i></a>
          </div>
          <div className="right d-flex align-items-center justify-content-center ">
            <img className='person  ' src={myimg} alt="Marc Amgad" />
            <div className="blackcross"></div>
          </div>
        </div>
      </div>
      <div className="berries">
        <div className="container">
          <div className="left col-8 d-flex flex-column align-items-start justify-content-center py-5">
            <h1> It Berries</h1>
            <p>Nulla in velit a metus rhoncus tempus. Nulla congue
              nulla vel sem varius finibus. Sed ornare sit amet lorem
              sed viverra. In vel urna quis libero viverra facilisis
              ut ac est. Morbi commodo, eros in dignissim tempus, lacus
              odio rutrum augue, in semper sem magna quis tellus. Etiam
              enim erat, suscipit eu semper a, dictum sit amet elit. Nunc
              egestas nisi eget enim gravida facilisis. Pellentesque laoreet
              varius turpis vel pharetra. Ut ante justo, consequat vitae
              elementum tempor, accumsan nec eros. </p>
          </div>
          <div className="right">
          </div>
        </div>
      </div>
      <section class="about">
        <div class="title-box">
          <h2>ABOUT ME</h2>
        </div>
        <p class="desc">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus.
          Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.
        </p>
        <div class="explore">
          <span></span>
          <p>EXPLORE</p>
          <span></span>
        </div>
        <div class="divider">〰〰〰</div>
        <div class="services">
          <div class="service">
            <h3>DESIGN</h3>
            <p>I can design the site based on your needs and suggestions. I can also design the site from scratch.</p>
          </div>
          <div class="service">
            <h3>DEVELOPMENT</h3>
            <p>I can design the site based on your needs and suggestions. I can also design the site from scratch.</p>
          </div>
          <div class="service">
            <h3>MAINTENANCE</h3>
            <p>I can design the site based on your needs and suggestions. I can also design the site from scratch.</p>
          </div>
        </div>
        <div class="divider">〰〰〰</div>

      </section>

      <section class="skills">

        <div class="title-box">
          <h2>SKILLS</h2>
        </div>

        <h4>USING NOW:</h4>
        <div class="skills-grid">
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/732/732212.png" />
            <p>HTML5</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/732/732190.png" />
            <p>CSS3</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919831.png" />
            <p>SASS</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png" />
            <p>JAVASCRIPT</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919851.png" />
            <p>REACT</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968672.png" />
            <p>BOOTSTRAP</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733553.png" />
            <p>GIT</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png" />
            <p>FIGMA</p>
          </div>
        </div>

        <h4>LEARNING:</h4>
        <div class="skills-grid">
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919825.png" />
            <p>NODEJS</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919836.png" />
            <p>MYSQL</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919836.png" />
            <p>MONGODB</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968381.png" />
            <p>TYPESCRIPT</p>
          </div>
        </div>

        <h4>OTHER SKILLS:</h4>
        <div class="skills-grid">
          <div class="skill">
            <img src="https://flagcdn.com/w80/gb.png" />
            <p>ENGLISH C1/C2</p>
          </div>
          <div class="skill">
            <img src="https://flagcdn.com/w80/es.png" />
            <p>SPANISH B1/B2</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/6132/6132222.png" />
            <p>C++</p>
          </div>
          <div class="skill">
            <img src="https://cdn-icons-png.flaticon.com/512/6132/6132221.png" />
            <p>C</p>
          </div>
        </div>
      </section>
      <section class="portfolio">

        <div class="portfolio-header">
          <div class="title-box">
            <h2>PORTFOLIO</h2>
          </div>
        </div>

        <div class="portfolio-nav">
          <span class="active">ALL</span>
          <span>CODED</span>
          <span>DESIGNED</span>
        </div>

        <div class="portfolio-grid">

          <div class="item"><img src="https://images.unsplash.com/photo-1557683316-973673baf926" /></div>
          <div class="item"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475" /></div>
          <div class="item"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" /></div>
          <div class="item"><img src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b" /></div>
          <div class="item"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" /></div>
          <div class="item"><img src="https://images.unsplash.com/photo-1557683316-973673baf926" /></div>

        </div>

        <p class="more">And many more to come!</p>

      </section>

      <section class="contact-section">
        <div class="contact-title">CONTACT</div>

        <p class="contact-subtitle">
          Nulla in velit a metus rhoncus tempus...
        </p>

        <div class="contact-divider">
          <span></span>
          <i>〰</i>
          <span></span>
        </div>

        <form class="contact-form">
          <div class="contact-group">
            <input type="text" placeholder="ENTER YOUR NAME*" />
          </div>

          <div class="contact-group">
            <input type="email" placeholder="ENTER YOUR EMAIL*" />
          </div>

          <div class="contact-group">
            <input type="text" placeholder="PHONE NUMBER" />
          </div>

          <div class="contact-group">
            <textarea placeholder="YOUR MESSAGE*"></textarea>
          </div>

          <button class="contact-btn">SUBMIT</button>
        </form>
      </section>
    </div>
  )
}
