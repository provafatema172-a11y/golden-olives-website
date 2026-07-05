import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

function Register() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    password: "", 
    confirmPassword: "" 
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    // পাসওয়ার্ড মিলছে কি না চেক করা
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      // ব্যাকএন্ডের রেজিস্ট্রেশন এপিআই কল (পোর্ট 5005 আপডেট করা হয়েছে)
      await axios.post("http://localhost:5005/api/register", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
      alert("✅ Registration successful! Please login.");
      navigate("/login"); 
    } catch (error) {
      console.error("Registration error:", error);
      alert("❌ Registration failed. User might already exist or server error.");
    }
  };

  return (
    <>
      <style>{`
        .register-page-wrapper { font-family: 'Montserrat', sans-serif; background-color: #000; min-height: 100vh; display: flex; flex-direction: column; }
        .register-split-container { display: flex; flex: 1; }
        .register-image-side { flex: 1.2; background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000') no-repeat center center/cover; display: flex; flex-direction: column; justify-content: center; padding: 60px; color: #fff; }
        .register-form-side { flex: 1; display: flex; justify-content: center; align-items: center; padding: 40px; background-color: #0a0a0a; }
        .custom-register-box { width: 100%; max-width: 420px; background: #000; padding: 40px; border-radius: 8px; border: 1px solid #333; }
        .register-title { font-size: 2rem; font-weight: 700; margin-bottom: 8px; color: #C5A059; text-align: center; }
        .register-subtitle { color: #aaa; font-size: 0.9rem; margin-bottom: 30px; text-align: center; }
        .custom-form-group { margin-bottom: 18px; }
        .custom-form-group label { display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px; color: #fff; }
        .custom-form-control { width: 100%; padding: 12px; border: 1px solid #333; border-radius: 4px; box-sizing: border-box; background: #1a1a1a; color: #fff; }
        .custom-register-btn { width: 100%; background: #C5A059; color: #000; padding: 14px; border: none; border-radius: 4px; font-weight: 700; cursor: pointer; margin-top: 10px; transition: 0.3s; }
        .custom-register-btn:hover { background: #b08d4b; }
        .google-btn { width: 100%; padding: 12px; border: 1px solid #C5A059; border-radius: 4px; background: transparent; color: #fff; cursor: pointer; margin-top: 15px; display: flex; justify-content: center; align-items: center; gap: 8px; transition: 0.3s; }
        .google-btn:hover { background: #C5A059; color: #000; }
        @media (max-width: 968px) { .register-image-side { display: none; } }
      `}</style>

      <div className="register-page-wrapper">
        <Navbar />
        <div className="register-split-container">
          <div className="register-image-side">
            <h1 style={{fontSize: '3rem', color: '#C5A059'}}>Join The Food Paradise.</h1>
            <p style={{color: '#ccc'}}>Create an account to unlock exclusive offers and fast-track table booking.</p>
          </div>

          <div className="register-form-side">
            <div className="custom-register-box">
              <h2 className="register-title">Create Account</h2>
              <p className="register-subtitle">Join Food Paradise</p>

              <form onSubmit={handleRegister}>
                <div className="custom-form-group">
                  <label>Full Name *</label>
                  <input type="text" name="name" className="custom-form-control" onChange={handleChange} required />
                </div>
                <div className="custom-form-group">
                  <label>Email *</label>
                  <input type="email" name="email" className="custom-form-control" onChange={handleChange} required />
                </div>
                <div className="custom-form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" className="custom-form-control" onChange={handleChange} />
                </div>
                <div className="custom-form-group">
                  <label>Password *</label>
                  <input type="password" name="password" className="custom-form-control" onChange={handleChange} required />
                </div>
                <div className="custom-form-group">
                  <label>Confirm Password *</label>
                  <input type="password" name="confirmPassword" className="custom-form-control" onChange={handleChange} required />
                </div>

                <button type="submit" className="custom-register-btn">Create Account</button>
                
                <div style={{textAlign: 'center', margin: '20px 0', color: '#666'}}>Or continue with</div>
                
                <button type="button" className="google-btn">Sign up with Google</button>

                <p style={{textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#aaa'}}>
                  Already have an account? <Link to="/login" style={{color: '#C5A059', fontWeight: 'bold', textDecoration: 'none'}}>Login here</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;