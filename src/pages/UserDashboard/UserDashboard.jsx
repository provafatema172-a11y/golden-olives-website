import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // লোডিং স্টেট যোগ করা হয়েছে
  const navigate = useNavigate();
  
  // লগইন করা ইউজারের ইমেইল লোকাল স্টোরেজ থেকে নিচ্ছি
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // যদি ইউজার লগইন না থাকে তবে লগইন পেজে পাঠিয়ে দিন
    if (!user || !user.email) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5005/api/orders?email=${user.email}`);
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate, user?.email]); // user?.email ডিপেন্ডেন্সি হিসেবে ব্যবহার করা হয়েছে

  if (loading) {
    return <div style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh', padding: '100px', textAlign: 'center' }}>Loading your dashboard...</div>;
  }

  return (
    <div style={{ padding: '100px 8% 50px', background: '#0a0a0a', color: '#fff', minHeight: '100vh', fontFamily: "'Montserrat', sans-serif" }}>
      
      <h1 style={{ color: '#C5A059', marginBottom: '20px', fontSize: '2.5rem' }}>My Dashboard</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>Welcome back, {user?.name || 'User'}!</p>

      {/* স্ট্যাটাস কার্ডস */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px', margin: '30px 0' }}>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '8px', border: '1px solid #333', textAlign: 'center' }}>
          <h4 style={{ color: '#aaa', marginBottom: '10px' }}>Loyalty Points</h4>
          <h2 style={{ fontSize: '2rem' }}>220</h2>
          <small style={{ color: '#C5A059' }}>= ৳22 in savings</small>
        </div>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '8px', border: '1px solid #333', textAlign: 'center' }}>
          <h4 style={{ color: '#aaa', marginBottom: '10px' }}>Total Orders</h4>
          <h2 style={{ fontSize: '2rem' }}>{orders.length}</h2>
        </div>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '8px', border: '1px solid #333', textAlign: 'center' }}>
          <h4 style={{ color: '#aaa', marginBottom: '10px' }}>Active Orders</h4>
          <h2 style={{ fontSize: '2rem' }}>{orders.filter(o => o.status !== 'Delivered').length}</h2>
        </div>
      </div>

      {/* Order History Table */}
      <h3 style={{ marginTop: '50px', borderBottom: '2px solid #C5A059', display: 'inline-block', paddingBottom: '5px' }}>Order History</h3>
      
      <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse', background: '#1a1a1a', borderRadius: '8px' }}>
        <thead>
          <tr style={{ background: '#0a0a0a', textAlign: 'left', color: '#C5A059' }}>
            <th style={{ padding: '20px' }}>ORDER ID</th>
            <th style={{ padding: '20px' }}>DATE</th>
            <th style={{ padding: '20px' }}>ITEMS</th>
            <th style={{ padding: '20px' }}>TOTAL</th>
            <th style={{ padding: '20px' }}>STATUS</th>
            <th style={{ padding: '20px' }}>ACTION</th>
          </tr>
        </thead>
        <tbody>
           {orders.length > 0 ? (
             orders.map((order) => (
               <tr key={order._id} style={{ borderBottom: '1px solid #333' }}>
                 <td style={{ padding: '20px' }}>#{order._id.slice(-6)}</td>
                 <td style={{ padding: '20px' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                 <td style={{ padding: '20px' }}>{order.items.map(item => item.name).join(", ")}</td>
                 <td style={{ padding: '20px' }}>৳{order.total}</td>
                 <td style={{ padding: '20px', color: order.status === 'Delivered' ? '#4caf50' : '#ff9800' }}>{order.status}</td>
                 <td style={{ padding: '20px' }}>
                   <button onClick={() => navigate(`/track-order/${order._id}`)} style={{ background: '#C5A059', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>Track</button>
                 </td>
               </tr>
             ))
           ) : (
             <tr>
               <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#777' }}>No recent orders found.</td>
             </tr>
           )}
        </tbody>
      </table>
    </div>
  );
}

export default UserDashboard;