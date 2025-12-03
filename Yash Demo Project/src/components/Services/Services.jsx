import './Services.css';

const Services = () => {
  const skills = [
    { title: 'Frontend', image: '/e56f3093dc181171a1966bf4763d4e4be9d90b8f.png' },
    { title: 'Backend', image: '/ef47cfe0dc41c779bd069635e2e7d378fcd6f474.png' },
    { title: 'Database', image: '/c6e441078e8c1b41c7ece4dcad953cbccf97468b.png' },
    { title: 'Tools & Others', image: '/49bc7294108d460e1d7d3af14fc25c14cfd355d4.png' }
  ];

  return (
    <section className="portfolio-skills" id="skills">
      <div className="portfolio-skills-container">
        <h2 className="portfolio-skills-title">Technical Skills</h2>
        <div className="portfolio-skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="portfolio-skills-card">
              <img src={skill.image} alt={skill.title} className="portfolio-skills-image" />
              <h3 className="portfolio-skills-card-title">{skill.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;