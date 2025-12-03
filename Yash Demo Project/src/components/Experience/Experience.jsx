import './Experience.css';

const Experience = () => {
  return (
    <section className="portfolio-experience">
      <div className="portfolio-experience-container">
        <h2 className="portfolio-experience-title">Experience</h2>
        <div className="portfolio-experience-block">
          <img src="/5c810590700c2da675aa63d9b74e7b6579b884e7.png" alt="Office Meeting" className="portfolio-experience-image" />
          <div className="portfolio-experience-content">
            <h3 className="portfolio-experience-role">Frontend Developer Intern</h3>
            <div className="portfolio-experience-company">TechNova Solutions</div>
            <div className="portfolio-experience-duration">2022–2023</div>
            <ul className="portfolio-experience-points">
              <li>Developed responsive web interfaces using React and CSS</li>
              <li>Collaborated with design team to implement UI/UX mockups</li>
              <li>Optimized application performance and user experience</li>
            </ul>
          </div>
        </div>
        
        <div className="portfolio-experience-block">
          <div className="portfolio-experience-content">
            <h3 className="portfolio-experience-role">Freelance Web Developer</h3>
            <div className="portfolio-experience-duration">2023–Present</div>
            <ul className="portfolio-experience-points">
              <li>Built custom websites for small businesses and startups</li>
              <li>Managed full project lifecycle from design to deployment</li>
            </ul>
          </div>
          <img src="/97b261a8b1cccba70bf7968dc04e223bfa71aaa6.png" alt="Freelance Developer" className="portfolio-experience-image" />
        </div>
      </div>
    </section>
  );
};

export default Experience;