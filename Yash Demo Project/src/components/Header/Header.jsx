import './Header.css';

function Header() {
  return (
    <div className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting">Hi, I'm Karan Patel</p>
          <h1 className="main-title">Web Developer</h1>
          <p className="description">
            who loves turning ideas into clean, functional, and high-performing<br />
            digital experiences.<br />
            I build responsive, fast, and user-friendly websites using modern<br />
            web technologies.
          </p>
          <div className="buttons">
            <button className="btn-primary">See work</button>
            <button className="btn-secondary">Let's Talk</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="circle-bg"></div>
          <div className="profile-card">
            <span className="user-icon">👤</span>
          </div>
          <div className="name-overlay">Karan Patel</div>
        </div>
      </div>
    </div>
  );
}

export default Header;