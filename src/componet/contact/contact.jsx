import React from 'react'
import '../home/home.css'
export default function Contact() {
  return (
    <div>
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
