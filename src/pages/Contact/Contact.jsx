import { useState } from "react";
import axios from "axios";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // পোর্ট নম্বর 5000 থেকে পরিবর্তন করে 5005 করা হয়েছে
      const response = await axios.post("http://localhost:5005/api/contact", formData);
      alert("✅ " + response.data.message);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@300;400;500&display=swap');

        .contact-page-wrapper {
          font-family: 'Montserrat', sans-serif;
          background-color: #121212;
          color: #e0e0e0;
          min-height: 100vh;
          padding-top: 80px;
        }

        .contact-hero {
          position: relative;
          background: linear-gradient(rgba(18,18,18,0.85), rgba(18,18,18,0.85)), 
                      url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600') center/cover;
          height: 35vh;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          border-bottom: 2px solid #C5A059;
        }

        .contact-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3.5rem;
          color: #C5A059;
          margin: 0;
        }

        .contact-main-section { padding: 80px 10%; max-width: 1200px; margin: 0 auto; }

        .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; }

        .contact-main-title { font-family: 'Playfair Display', serif; font-size: 2.5rem; color: #C5A059; margin-bottom: 30px; }

        .info-item-box {
          background: #1a1a1a;
          padding: 25px;
          margin-bottom: 20px;
          border-left: 4px solid #C5A059;
          border-radius: 4px;
        }

        .form-input {
          width: 100%;
          padding: 15px;
          background: #1a1a1a;
          border: 1px solid #333;
          color: white;
          margin-bottom: 15px;
          border-radius: 4px;
          box-sizing: border-box;
        }

        .submit-msg-btn {
          background-color: #C5A059;
          color: #121212;
          border: none;
          padding: 15px 30px;
          font-weight: 700;
          cursor: pointer;
          width: 100%;
          transition: 0.3s;
        }

        .submit-msg-btn:hover { background-color: #a88545; }

        .footer-dark { 
          background: #050505; 
          padding: 80px 8%; 
          border-top: 1px solid #333; 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
          gap: 40px; 
        }
      `}</style>

      <div className="contact-page-wrapper">
        <Navbar />

        <section className="contact-hero">
          <h1>Contact Us</h1>
        </section>

        <section className="contact-main-section">
          <div className="contact-grid">
            <div className="contact-info-panel">
              <h2 className="contact-main-title">Reach Out</h2>
              <div className="info-item-box">
                <h4>📍 Location</h4>
                <p style={{color:'#aaa'}}>Baishawpukur, CDA Road, G-block, Chittagong</p>
              </div>
              <div className="info-item-box">
                <h4>📞 Phone</h4>
                <p style={{color:'#aaa'}}>019089808078</p>
              </div>
            </div>

            <div className="contact-form-panel">
              <h3 style={{color: '#C5A059', fontFamily: "'Playfair Display', serif"}}>Send A Message</h3>
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" className="form-input" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" className="form-input" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                <textarea name="message" className="form-input" style={{height:'120px'}} placeholder="Your Message" value={formData.message} onChange={handleChange} required></textarea>
                <button type="submit" className="submit-msg-btn">SEND MESSAGE</button>
              </form>
            </div>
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

export default Contact;