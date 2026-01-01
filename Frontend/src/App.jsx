import React, { useState } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  // Mobile Menu State
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Ensure your backend is running on port 5000
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div>
      {/* --- HEADER --- */}
      <header>
        <div className="container header-container">
          <a href="#" className="logo">Suhani<span> Kanani</span></a>

          {/* Navigation */}
          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li><a href="#hero">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          {/* Hamburger Button */}
          <button
            className="menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </header>


      {/* --- HERO --- */}
      <section id="hero" className="hero">
        <div className="container" style={{ display: 'flex', width: '100%', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="hero-content">
            <span className="badge">👋 Available for Work</span>
            <h1>Building Digital <br /><span>Masterpieces</span> With Code.</h1>
            <p>I am a dedicated Full Stack Developer crafting scalable web applications using React.js and Node.js.As a Web Developer, I Am Responsible For
              Designing And developing Web Pages.
              My Primary Focus Is To Create Responsive,
              User-Friendly Experience That Meet The Needs
              Of A Diverse Online Audience.</p>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">Let's Talk</a>
              <a href="src/assets/suhani kanani resume.pdf" className="btn btn-outline">Resume</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="avatar-frame">
              <img src="https://picsum.photos/seed/johndoe2024/600/600" alt="John Doe" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services">
        <div className="container">
          <div className="section-header">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>What I Offer</h2>
            <p style={{ color: '#94a3b8' }}>Specialized services tailored to your business needs.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><i className="fas fa-laptop-code"></i></div>
              <h3>Frontend Development</h3>
              <p style={{ color: '#94a3b8' }}>Building pixel-perfect, responsive UIs with HTML, CSS, JS, React and Tailwind CSS.</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><i className="fas fa-server"></i></div>
              <h3>Backend Development</h3>
              <p style={{ color: '#94a3b8' }}>Creating secure, scalable APIs and databases using Node.js, MVC architecture and Express Js.</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><i className="fas fa-database"></i></div>
              <h3>Databse</h3>
              <p style={{ color: '#94a3b8' }}>Create a database with MongoDB Compass.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SKILLS --- */}
      <section id="skills" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <div className="section-header">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Tech Stack</h2>
          </div>
          <div className="skills-container">
            <div className="skill-box"><i className="fab fa-html5"></i><h3>HTML5</h3></div>
            <div className="skill-box"><i className="fab fa-css3-alt"></i><h3>CSS3</h3></div>
            <div className="skill-box"><i className="fab fa-js"></i><h3>JavaScript</h3></div>
            <div className="skill-box"><i className="fab fa-react"></i><h3>React</h3></div>
            <div className="skill-box"><i className="fab fa-node-js"></i><h3>Node.js</h3></div>
            <div className="skill-box"><i className="fas fa-database"></i><h3>MongoDB</h3></div>
          </div>
        </div>
      </section>


      {/* --- PROJECTS --- */}
      <section id="projects">
        <div className="container">
          <div className="section-header">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Featured Projects</h2>
          </div>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-img"><img src="src/assets/food app.png" alt="Project" /></div>
              <div className="project-content">
                <h3>Online Food Orderring App</h3>
                <p style={{ color: '#94a3b8', marginBottom: '10px' }}>Developed a BookStore project using React.js, Node.js,
                  JWTtoken, Stripe, MongoDB.Only they will be able to order
                  food. And it will also show where their order has reached.</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-outline" style={{ padding: '5px 15px', borderRadius: '4px' }}><a href='https://github.com/SuhaniKanani/FoodAPP_MERN'>Code</a></button>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-img"><img src="src/assets/book app.png" alt="Project" /></div>
              <div className="project-content">
                <h3>Bookstore</h3>
                <p style={{ color: '#94a3b8', marginBottom: '10px' }}>Developed a BookStore project using React.js, Node.js,
                  MongoDB. Enabling User Authentication. Designed an
                  attractive and responsive website.
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-outline" style={{ padding: '5px 15px', borderRadius: '4px' }}><a href='https://github.com/SuhaniKanani/BookStore_with_MERN'>Code</a></button>
                </div>
              </div>
            </div>

          </div>
        </div>
        <br />
        <div className="container">

          <div className="projects-grid">
            <div className="project-card">
              <div className="project-img"><img src="src/assets/bookstore app.png" alt="Project" /></div>
              <div className="project-content">
                <h3>Keep Notes</h3>
                <p style={{ color: '#94a3b8', marginBottom: '10px' }}>Built a responsive keep notes website. Using Express, Node.js,
                  MongoDB, use Ejs for user experience. Where you can store
                  your books information. Also you can do CRUD operations.

                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-outline" style={{ padding: '5px 15px', borderRadius: '4px' }}><a href='https://github.com/SuhaniKanani/BookStore_CRUDwithMongodb_usingMulter'>Code</a></button>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-img"><img src="src/assets/blog system.png" alt="Project" /></div>
              <div className="project-content">
                <h3>Blog System</h3>
                <p style={{ color: '#94a3b8', marginBottom: '10px' }}>Built a responsive Blog system website. Using Express, Node.js,
                  MongoDB, JWT token. Where you can add blog and also saw that blog. Also you can do CRUD operations.

                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-outline" style={{ padding: '5px 15px', borderRadius: '4px' }}><a href='https://github.com/SuhaniKanani/blog_with_auth'>Code</a></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact">
        <div className="container">
          <div className="section-header">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Get In Touch</h2>
          </div>
          <div className="contact-wrapper">
            <div className="contact-left">
              <h3 style={{ fontSize: '2rem', marginBottom: '10px' }}>Contact Info</h3>
              <p style={{ marginBottom: '40px', opacity: 0.9 }}>Feel free to reach out!</p>
              <div style={{ marginBottom: '20px' }}><i className="fas fa-envelope"></i> kananisuhani2509@gmail.com</div>
              <div><i className="fas fa-phone"></i> +91 8160081028</div>
            </div>
            <div className="contact-right">
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group">
                    <label style={{ color: '#94a3b8' }}>Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label style={{ color: '#94a3b8' }}>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label style={{ color: '#94a3b8' }}>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label style={{ color: '#94a3b8' }}>Message</label>
                  <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'success' && <p style={{ color: '#10b981', marginTop: '10px', textAlign: 'center' }}>Message Sent Successfully!</p>}
                {status === 'error' && <p style={{ color: '#ef4444', marginTop: '10px', textAlign: 'center' }}>Error Sending Message.</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer>
        <div className="container">
          <div className="footer-socials">
            <a href="https://github.com/SuhaniKanani"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/suhani-kanani-b6988b31b/"><i className="fab fa-linkedin"></i></a>
          </div>
          <p style={{ color: '#94a3b8' }}>&copy;Thank You!</p>
        </div>
      </footer>
    </div>
  );
}

export default App;