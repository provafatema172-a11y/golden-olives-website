import { useState } from "react";
import axios from "axios";
import Navbar from "../Navbar/Navbar";

function Reservation() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", date: "", guests: "1 Guest", time: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      // পোর্ট নম্বর 5000 থেকে পরিবর্তন করে 5005 করা হয়েছে
      const response = await axios.post("http://localhost:5005/api/reserve", formData);
      alert("🥂 " + response.data.message);
      setFormData({ name: "", email: "", phone: "", date: "", guests: "1 Guest", time: "" });
    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to book! Check your backend connection.");
    }
  };

  return (
    <>
      <style>{`
        .res-container { font-family: 'Montserrat', sans-serif; background-color: #121212; color: #ffffff; min-height: 100vh; padding-top: 120px; padding-bottom: 50px; }
        .res-header { text-align: center; margin-bottom: 50px; }
        .res-header h1 { color: #C5A059; font-family: 'Playfair Display', serif; font-size: 3rem; }
        .res-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; max-width: 1000px; margin: 0 auto; padding: 0 20px; }
        .form-card { background: #1a1a1a; padding: 40px; border-radius: 12px; border: 1px solid #333; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; color: #aaa; }
        .form-control { width: 100%; padding: 12px; border: 1px solid #333; border-radius: 5px; background: #121212; color: white; box-sizing: border-box; }
        .submit-btn { width: 100%; background: #C5A059; color: #121212; padding: 15px; border: none; border-radius: 5px; font-weight: bold; cursor: pointer; transition: 0.3s; }
        .submit-btn:hover { background: #b08d4d; }
        .info-box { background: #1a1a1a; color: #ffffff; padding: 30px; border-radius: 12px; border: 1px solid #C5A059; height: fit-content; }
        @media (max-width: 768px) { .res-layout { grid-template-columns: 1fr; } }
      `}</style>

      <div className="res-container">
        <Navbar />
        <div className="res-header">
          <h1>Reserve a Table</h1>
          <p>Book your exclusive dining experience at Food Paradise</p>
        </div>

        <div className="res-layout">
          <div className="form-card">
            <h3 style={{ color: '#C5A059', marginBottom: '20px' }}>Reservation Details</h3>
            <form onSubmit={handleBooking}>
              <div className="form-group"><label>Full Name *</label><input type="text" name="name" value={formData.name} className="form-control" required onChange={handleChange} /></div>
              <div className="form-group"><label>Email *</label><input type="email" name="email" value={formData.email} className="form-control" required onChange={handleChange} /></div>
              <div className="form-group"><label>Phone Number *</label><input type="tel" name="phone" value={formData.phone} className="form-control" required onChange={handleChange} /></div>
              <div className="form-group"><label>Date *</label><input type="date" name="date" value={formData.date} className="form-control" required onChange={handleChange} /></div>
              <div className="form-group"><label>Number of Guests *</label>
                <select name="guests" value={formData.guests} className="form-control" onChange={handleChange}>
                  <option>1 Guest</option><option>2 Guests</option><option>3-5 Guests</option><option>Large Group</option>
                </select>
              </div>
              <div className="form-group"><label>Preferred Time *</label><input type="time" name="time" value={formData.time} className="form-control" required onChange={handleChange} /></div>
              <button type="submit" className="submit-btn">Confirm Reservation</button>
            </form>
          </div>
          <div className="info-box">
            <h3 style={{ color: '#C5A059' }}>Why Reserve with Us?</h3>
            <p>• Guaranteed Premium Seating<br/><br/>• Personalized Service for Special Occasions<br/><br/>• Flexible Booking & Easy Cancellation<br/><br/>• Priority Access to New Seasonal Menus</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reservation;