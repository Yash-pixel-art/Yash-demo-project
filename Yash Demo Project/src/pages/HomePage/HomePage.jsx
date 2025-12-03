import './HomePage.css';
import '../../print.css';
import MyNavbar from '../../components/Navbar/Navbar';
import Header from '../../components/Header/Header';
import About from '../../components/About/About';
import Services from '../../components/Services/Services';
import Journey from '../../components/Journey/Journey';
import Experience from '../../components/Experience/Experience';
import Projects from '../../components/Projects/Projects';
import Testimonials from '../../components/Testimonials/Testimonials';
import Contact from '../../components/Contact/Contact';
import Footer from '../../components/Footer/Footer';

const HomePage = () => {
  return (
    <div className="wrap">
      <Navbar />
      <Header />
      <About />
      <Services />
      <Journey />
      <Experience />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;