import './About.css';

const About = () => {
  return (
    <section className="portfolio-about-section">
      <div className="portfolio-container portfolio-about-container">
        <div className="portfolio-about-image">
          <div className="portfolio-about-blob"></div>
        </div>
        
        <div className="portfolio-about-content">
          <h2 className="portfolio-about-title">About Me</h2>
          <p className="portfolio-about-text">
            I'm a passionate web developer with a strong eye for design and detail. My work focuses on creating seamless digital experiences through efficient code and thoughtful user interfaces.
          </p>
          <p className="portfolio-about-text">
            Over the past few years, I've collaborated with startups and agencies to build websites that are not only beautiful but also optimized for performance and scalability.
          </p>
          <p className="portfolio-about-text">
            When I'm not coding, you'll find me experimenting with UI animations, learning new frameworks, or exploring web accessibility improvements.
          </p>
          <div className="portfolio-signature">Karan Patel</div>
        </div>
      </div>
    </section>
  );
};

export default About;