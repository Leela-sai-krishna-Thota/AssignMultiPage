import React from 'react'
import { Link } from 'react-router-dom'
import '../index.css'

const Hero = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1>Welcome to Our MultiPage React Website</h1>
        <p>
          Explore a clean, modern, and fully responsive React project with multiple pages.
          Learn how to use React Router and build beautiful web applications.
        </p>
        <div className="hero-buttons">
          <Link to="/about" className="btn">Learn More</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
        </div>
      </section>

      <section className="features-section">
        <h2>Features</h2>
        <ul>
          <li>Seamless page navigation with React Router</li>
          <li>Responsive and modern design</li>
          <li>Easy to customize for your projects</li>
          <li>Perfect for beginners to learn React structure</li>
        </ul>
      </section>
    </div>
  )
}

export default Hero
