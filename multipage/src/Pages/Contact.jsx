import React from 'react'
import Navbar from '../components/Navbar'
import '../index.css'

const Contact = () => {
  return (
    <div className="contact-container">
        <Navbar />
      <h1>Contact Us</h1>
      <p>
        Have questions, suggestions, or feedback?  
        We’d love to hear from you! Fill out the form below or reach us through our social channels.
      </p>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="name">Full Name</label>
        <input type="text" id="name" placeholder="Enter your name" required />

        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" placeholder="Enter your email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" rows="5" placeholder="Type your message here..." required></textarea>

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <h3>Other Ways to Reach Us</h3>
        <p>Email: info@example.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Vishnu Institute of Technology, Bhimavaram</p>
      </div>
    </div>
  )
}

export default Contact
