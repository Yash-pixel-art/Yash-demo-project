import './Navbar.css';

function Navbar() {
  return (
    <header className="header">
      <div className="skew-overlay"></div>
      
      <div className="container">
        <nav className="navbar">
          <div className="logo">Karan Patel</div>
          
          <div className="nav-links">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About Me</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#journey" className="nav-link">Journey</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#testimonials" className="nav-link">Testimonials</a>
            <button className="contact-btn">Contact</button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;