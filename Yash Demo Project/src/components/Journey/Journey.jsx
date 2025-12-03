import './Journey.css';

const Journey = () => {
  return (
    <section className="portfolio-journey" id="journey">
      <div className="portfolio-journey-container">
        <h2 className="portfolio-journey-title">My Journey</h2>
        <h3 className="portfolio-journey-subtitle">Education</h3>
        
        <div className="portfolio-journey-timeline">
          <div className="portfolio-journey-row">
            <div className="portfolio-journey-item">
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <div className="portfolio-journey-institution-line">
                <span className="portfolio-journey-institution">Christ University, Bengaluru</span>
                <span className="portfolio-journey-duration">2019–2022</span>
              </div>
            </div>
            <div className="portfolio-journey-line"></div>
            <div className="portfolio-journey-item">
              <h3>Certificate in Full Stack Web Development</h3>
              <div className="portfolio-journey-institution-line">
                <span className="portfolio-journey-institution">Udemy / Coursera</span>
                <span className="portfolio-journey-duration">2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;