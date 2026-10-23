import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <style>{`
        /* Google Font Import */
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@300;400;500&display=swap');

        .about-page-wrapper { 
          font-family: 'Montserrat', sans-serif; 
          background-color: #121212; 
          color: #e0e0e0; 
          min-height: 100vh;
          padding-top: 80px; 
        }

        .about-hero { 
          position: relative; 
          background: linear-gradient(rgba(18,18,18,0.85), rgba(18,18,18,0.85)), 
                      url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600') center/cover; 
          height: 40vh; 
          display: flex; 
          justify-content: center; 
          align-items: center; 
          text-align: center; 
          border-bottom: 2px solid #C5A059;
        }
        
        .about-hero h1 { 
          font-family: 'Playfair Display', serif; 
          font-size: 3.5rem; 
          color: #C5A059; 
          margin: 0; 
          letter-spacing: 2px;
        }

        .about-section { padding: 80px 10%; max-width: 900px; margin: 0 auto; text-align: center; }
        
        .story-text { 
          font-size: 1.15rem; 
          line-height: 1.9; 
          color: #b0b0b0; 
          margin-bottom: 40px; 
          font-weight: 300;
        }

        .highlight-box { 
          background: #1a1a1a; 
          padding: 40px; 
          border-left: 5px solid #C5A059; 
          text-align: left; 
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .footer-dark { 
          background: #050505; 
          padding: 80px 8%; 
          border-top: 1px solid #333; 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
          gap: 40px; 
        }
        
        h1, h2, h3, h4 { font-family: 'Playfair Display', serif; color: #C5A059; }
      `}</style>

      <div className="about-page-wrapper">
        <Navbar />

        <section className="about-hero">
          <div className="about-hero-content">
            <h1>Our Culinary Story</h1>
          </div>
        </section>

        <section className="about-section">
          <h2>Welcome to Food Paradise</h2>
          <p className="story-text">
            At Food Paradise, we believe dining is an art form, not just a necessity. Nestled in the heart of Chittagong, we curate a unique culinary journey that blends the finest organic ingredients with the creative genius of our master chefs. Discover a world where taste meets elegance, and every plate tells a story of perfection.
          </p>
          
          <div className="highlight-box">
            <h4>📍 Visit Our Paradise</h4>
            <p style={{ color: '#aaa', fontSize: '1.1rem', lineHeight: '1.6' }}>
              Baishawpukur, CDA Road, G-block, Chittagong. Drop by for an unparalleled dining experience, or call us at <strong>019089808078</strong> to reserve your table.
            </p>
          </div>
        </section>

        <footer className="footer-dark">
          <div>
            <h3 style={{ color: "#C5A059" }}>Food Paradise</h3>
            <p style={{ color: "#aaa", marginTop: '15px' }}>Experience the finest cuisine with exceptional service. We serve freshness on every plate.</p>
          </div>
          <div>
            <h3 style={{ color: "#C5A059" }}>Quick Links</h3>
            <Link to="/" style={{ display: "block", color: "#aaa", textDecoration: "none", marginBottom: "8px" }}>Home</Link>
            <Link to="/menu" style={{ display: "block", color: "#aaa", textDecoration: "none", marginBottom: "8px" }}>Menu</Link>
            <Link to="/reservation" style={{ display: "block", color: "#aaa", textDecoration: "none", marginBottom: "8px" }}>Reservation</Link>
            <Link to="/about" style={{ display: "block", color: "#aaa", textDecoration: "none", marginBottom: "8px" }}>About</Link>
            <Link to="/contact" style={{ display: "block", color: "#aaa", textDecoration: "none" }}>Contact Us</Link>
          </div>
          <div>
            <h3 style={{ color: "#C5A059" }}>Contact Info</h3>
            <p style={{ margin: "0 0 10px 0", color: "#aaa" }}>Baishawpukur, CDA Road, G-block<br />Chittagong, Bangladesh</p>
            <p style={{ margin: "0 0 10px 0", color: "#aaa" }}>Phone: 019089808078</p>
            <p style={{ margin: "0 0 10px 0", color: "#aaa" }}>Owner: Fatema Sultana</p>
            <p style={{ margin: "0", color: "#ffffff", fontWeight: "bold" }}>ID: C123456789</p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default About;