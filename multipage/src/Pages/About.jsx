import React from 'react'
import Navbar from '../components/Navbar'
import '../index.css'

const About = () => {
  return (
    <div className="about-container">
        <Navbar />
      <h1>About Me</h1>
      <p>
        Welcome to <strong>MultiPage React Website</strong> — a simple and elegant demo project
        built using <strong>React Router</strong>. This project showcases how to create multiple
        pages in a single-page React application with seamless navigation.
      </p>

      <p>
        Our goal is to help beginners understand how routing works in React and how to structure
        a clean, maintainable project with separate pages like Home, About, and Contact.
      </p>

      <p>
        Technologies used in this project include:
      </p>
      <ul>
        <li>React JS for frontend UI</li>
        <li>React Router DOM for page navigation</li>
        <li>Vite for fast development and hot reloading</li>
        <li>Modern CSS for responsive design</li>
      </ul>

      <p>
        This project is created by <strong>Leela</strong>, a passionate Computer Science
        Engineering student who enjoys building modern web applications and exploring new
        technologies.
      </p>

      <p>
        Feel free to explore the other pages to learn more about the structure and styling!
      </p>
    </div>
  )
}

export default About
