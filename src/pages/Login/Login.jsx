import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // অ্যাডমিন লগইন লজিক
    if (role === "admin" && email === "admin@foodparadise.com" && password === "admin123") {
      localStorage.setItem("adminLoggedIn", "true");
      alert("✅ Welcome Admin!");
      navigate("/admin-dashboard");
    } 
    // ইউজার লগইন লজিক (ব্যাকএন্ড কানেকশন - পোর্ট 5005)
    else if (role === "user") {
      try {
        const response = await axios.post("http://localhost:5005/api/login", {
          email,
          password
        });

        if (response.data && response.data.success) {
          localStorage.setItem("user", JSON.stringify({ email: email, name: response.data.name }));
          alert("✅ Login successful! Enjoy your meal.");
          navigate("/"); 
        } else {
          alert("❌ " + (response.data.message || "Invalid credentials"));
        }
      } catch (error) {
        console.error("Login error:", error);
        alert("❌ Invalid email or password. Please try again.");
      }
    } 
    else {
      alert("❌ Invalid credentials or role!");
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#000', color: '#fff', fontFamily: 'Montserrat, sans-serif' }}>
      {/* বাম পাশের ইমেজ সেকশন */}
      <div style={{
        flex: 1,
        background: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1500&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px'
      }}>
        <h1 style={{ fontSize: '48px', color: '#C5A059', marginBottom: '20px' }}>Join The Food Paradise.</h1>
        <p style={{ color: '#ccc', fontSize: '18px' }}>Log in to access your dashboard, track orders, and reserve tables.</p>
      </div>

      {/* ডান পাশের লগইন ফর্ম */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px', backgroundColor: '#0a0a0a' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '20px' }}>Login Account</h2>
          
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Select Role</label>
              <select onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '14px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
              <input type="email" placeholder="your@email.com" required onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '14px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
              <input type="password" placeholder="••••••••" required onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '14px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px', boxSizing: 'border-box' }} />
            </div>

            <button type="submit" style={{ width: '100%', padding: '16px', background: '#C5A059', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', borderRadius: '4px', transition: '0.3s' }}>
              Login Now
            </button>
          </form>

          <p style={{ marginTop: '20px', textAlign: 'center', color: '#aaa' }}>
            Don't have an account? <Link to="/register" style={{ color: '#C5A059', fontWeight: 'bold', textDecoration: 'none' }}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;