import './Contact.css';

const Contact = () => {
  return (
    <section className="portfolio-contact" id="contact">
      <div className="portfolio-contact-container">
        <h2 className="portfolio-contact-title">Contact</h2>
        <div className="portfolio-contact-subtitle">
          Let's work together to bring your ideas to life. Get in touch and let's discuss your next project.
        </div>
        <div className="portfolio-contact-content">
          <div className="portfolio-contact-left">
          <div className="portfolio-contact-item">
            <span className="portfolio-contact-icon">📧</span>
            <div>karan.patel@email.com</div>
          </div>
          <div className="portfolio-contact-item">
            <span className="portfolio-contact-icon">🌐</span>
            <div>www.karanpatel.dev</div>
          </div>
          <div className="portfolio-contact-item">
            <span className="portfolio-contact-icon">📱</span>
            <div>+91 98765 43210</div>
          </div>
          <div className="portfolio-contact-social">
            <span>📘</span>
            <span>📷</span>
            <span>💼</span>
            <span>📌</span>
          </div>
        </div>
        
        <div className="portfolio-contact-right">
          <form className="portfolio-contact-form">
            <input 
              type="text" 
              placeholder="Name" 
              className="portfolio-contact-input"
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="portfolio-contact-input"
            />
            <textarea 
              placeholder="Message" 
              rows="6"
              className="portfolio-contact-textarea"
            ></textarea>
            <button type="submit" className="portfolio-contact-btn">Send</button>
          </form>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;