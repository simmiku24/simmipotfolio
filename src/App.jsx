// import './App.css'
// import Card from './card';

// // function Triangle(){
// //   return (
// //     <div className='triangle'></div>
// //   );
// // }
// function App(){
//   return (
//     <>
//      {/* <h1>Hello React course me aapka suagat hai</h1>
//      <Triangle/>
//      <Triangle/>
//      <Triangle/>
//      <Triangle/> */}
// <div className='grid'>
//    <Card title="simmi" description="Abhinandan"/>
//    <Card title="simmi" description="Abhinandan"/>
//    <Card title="simmi" description="Abhinandan"/>
// </div>
//     </>
//   )
  
// }
// export default App;

import "./App.css";
import profile from "./assets/sam.png";

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Simmi<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      {/* Hero Section */}
      <section id="home" className="hero">

        <div className="hero-content">

          <p className="small-text">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Simmi Kumari</span>
          </h1>

          <h2>
            MCA Graduate & Frontend Developer
          </h2>

          <p className="hero-description">
            I am passionate about building responsive and
            user-friendly web applications using JavaScript
            and React.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

          </div>

        </div>


        {/* Profile Card */}
        <div className="hero-card">

          <img
            src={profile}
            alt="Simmi Kumari"
            className="profile-image"
          />

          <h3>Simmi Kumari</h3>

          <p>
            Java | JavaScript | React
          </p>

        </div>

      </section>


      {/* About Section */}
      <section id="about" className="section">

        <p className="section-label">
          ABOUT ME
        </p>

        <h2 className="section-title">
          A little bit about me
        </h2>

        <p className="about-text">
          I have completed my MCA and I am passionate about
          software development. I enjoy solving programming
          problems and creating web applications.

          I have experience working with Java, JavaScript,
          React, HTML, CSS and databases. I am continuously
          learning new technologies and looking for
          opportunities to grow as a software developer.
        </p>

      </section>


      {/* Skills Section */}
      <section id="skills" className="section skills-section">

        <p className="section-label">
          MY SKILLS
        </p>

        <h2 className="section-title">
          Technologies I work with
        </h2>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Java</h3>
            <p>
              Core Java, OOPs, Collections
            </p>
          </div>


          <div className="skill-card">
            <h3>JavaScript</h3>
            <p>
              ES6+, Functions, DOM, Arrays
            </p>
          </div>


          <div className="skill-card">
            <h3>React</h3>
            <p>
              Components, Props, State, Hooks
            </p>
          </div>


          <div className="skill-card">
            <h3>Frontend</h3>
            <p>
              HTML5, CSS3, javascript
            </p>
          </div>


          <div className="skill-card">
            <h3>Database</h3>
            <p>
              MySQL, Firebase
            </p>
          </div>


          <div className="skill-card">
            <h3>Tools</h3>
            <p>
              Git, GitHub, VS Code
            </p>
          </div>

        </div>

      </section>


      {/* Projects Section */}
      <section id="projects" className="section">

        <p className="section-label">
          MY WORK
        </p>

        <h2 className="section-title">
          Featured Projects
        </h2>


        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">

            <div className="project-number">
              01
            </div>

            <h3>
              Farmer–Buyer Mobile App
            </h3>

            <p>
              A mobile application that connects farmers
              directly with buyers. It includes product
              listing, price negotiation, price
              recommendations and weather updates.
            </p>

            <div className="tech">

              <span>Java</span>
              <span>Firebase</span>
              <span>Android</span>

            </div>

          </div>


          {/* Project 2 */}
          <div className="project-card">

            <div className="project-number">
              02
            </div>

            <h3>
              Nike E-commerce Website
            </h3>

            <p>
              A Nike-inspired e-commerce website built
              using HTML, CSS and JavaScript with a
              responsive and interactive frontend.
            </p>

            <div className="tech">

              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>

            </div>

          </div>

        </div>

      </section>
      {/* Contact Section */}
<section id="contact" className="contact-section">

  <p className="section-label">
    CONTACT
  </p>

  <h2>
    Let's Connect
  </h2>

  <p>
    I'm currently looking for opportunities to start
    my career in software development.
  </p>

  <div className="contact-links">

    <a
      href="mailto:simmikumari4776@gmail.com"
      className="contact-item"
    >
      📧
      <span>
        <strong>Email</strong>
        <small>simmikumari4776@gmail.com</small>
      </span>
    </a>

    <a
      href="https://github.com/simmiku24"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-item"
    >
      💻
      <span>
        <strong>GitHub</strong>
        <small>GitHub Profile</small>
      </span>
    </a>

    <a
      href="https://www.linkedin.com/in/simmi-kumari-46483a292/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-item"
    >
      💼
      <span>
        <strong>LinkedIn</strong>
        <small>LinkedIn Profile</small>
      </span>
    </a>

  </div>

</section>


      

      {/* Footer */}
      <footer>

        <p>
          © 2026 Simmi Kumari
        </p>

        <p>
          Built with React ⚛️
        </p>

      </footer>

    </div>
  );
}

export default App;