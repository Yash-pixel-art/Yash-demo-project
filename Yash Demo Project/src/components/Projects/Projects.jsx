import './Projects.css';

const Projects = () => {
  return (
    <section className="portfolio-projects" id="projects">
      <div className="portfolio-projects-container">
        <h2 className="portfolio-projects-title">Projects</h2>
        
        <div className="portfolio-projects-item">
          <img src="/e3e7ea37112c8ccf649d2c5e8d998f4efd7ff932.png" alt="Stock Trading Dashboard" className="portfolio-projects-image" />
          <div className="portfolio-projects-content">
            <h3 className="portfolio-projects-name">Stock Trading Dashboard</h3>
            <div className="portfolio-projects-description">
              A real-time stock trading platform built with React and Node.js, 
              featuring live market data, portfolio management, and advanced 
              charting capabilities for seamless trading experience.
            </div>
          </div>
        </div>
        
        <div className="portfolio-projects-item">
          <div className="portfolio-projects-content">
            <h3 className="portfolio-projects-name">E-Commerce Platform</h3>
            <div className="portfolio-projects-description">
              Full-featured online shopping platform with user authentication, 
              product catalog, shopping cart, payment integration, and admin 
              dashboard for complete e-commerce functionality.
            </div>
          </div>
          <img src="/c012fd1a483b9621b0b8e4fdc899fe6ecd4b27a5.png" alt="E-Commerce Platform" className="portfolio-projects-image" />
        </div>
      </div>
    </section>
  );
};

export default Projects;