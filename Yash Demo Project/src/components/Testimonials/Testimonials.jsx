import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      review: "Karan delivered an exceptional website that exceeded our expectations.",
      image: ""
    },
    {
      name: "Mike Chen",
      review: "Professional, reliable, and incredibly talented developer.",
      image: ""
    },
    {
      name: "Emily Davis",
      review: "Outstanding work on our e-commerce platform. Highly recommended!",
      image: ""
    },
    {
      name: "Alex Rodriguez",
      review: "Great communication and delivered exactly what we needed.",
      image: ""
    }
  ];

  return (
    <section className="portfolio-testimonials" id="testimonials">
      <div className="portfolio-testimonials-container">
        <h2 className="portfolio-testimonials-title">Testimonials</h2>
        <div className="portfolio-testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="portfolio-testimonials-card">
              <div className="portfolio-testimonials-image">
                <i className="fas fa-user"></i>
              </div>
              <div className="portfolio-testimonials-quote">❝</div>
              <div className="portfolio-testimonials-review">{testimonial.review}</div>
              <div className="portfolio-testimonials-name">{testimonial.name}</div>
              <div className="portfolio-testimonials-social">
                <span>📘</span>
                <span>📷</span>
                <span>💼</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;