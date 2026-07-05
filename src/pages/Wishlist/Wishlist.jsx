import React from 'react';
import Navbar from "../Navbar/Navbar";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  return (
    <div className="wishlist-page-wrapper" style={{ backgroundColor: "#fdfdfd", minHeight: "100vh" }}>
      <Navbar />
      
      <section style={{ maxWidth: "1000px", margin: "50px auto", padding: "0 20px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>My Wishlist</h2>
        <p style={{ color: "#666", marginBottom: "30px" }}>{wishlist.length} items saved</p>

        {wishlist.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <h3>Your Wishlist is empty!</h3>
            <Link to="/menu" style={{ color: "#f2521d", textDecoration: "none", fontWeight: "600" }}>Explore Menu</Link>
          </div>
        ) : (
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
            gap: "25px" 
          }}>
            {wishlist.map((item) => (
              <div key={item.id} style={{ 
                backgroundColor: "#fff", 
                padding: "20px", 
                borderRadius: "12px", 
                boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                position: "relative"
              }}>
                <button 
                  onClick={() => toggleWishlist(item)}
                  style={{ 
                    position: "absolute", 
                    top: "15px", 
                    right: "15px", 
                    background: "#fff0f0", 
                    border: "none", 
                    color: "#e53e3e", 
                    cursor: "pointer", 
                    padding: "8px", 
                    borderRadius: "50%" 
                  }}
                >
                  🗑️
                </button>

                <div style={{ 
                  backgroundColor: "#fff0e6", 
                  height: "150px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  borderRadius: "8px", 
                  marginBottom: "15px" 
                }}>
                  <span style={{ fontSize: "3rem" }}>🛒</span>
                </div>

                <h3 style={{ margin: "0 0 5px 0", fontSize: "1.2rem" }}>{item.name}</h3>
                <p style={{ color: "#f2521d", fontWeight: "700", marginBottom: "20px" }}>
                  {typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : item.price}
                </p>
                
                <button 
                  onClick={() => addToCart(item)}
                  style={{ 
                    backgroundColor: "#f2521d", 
                    color: "#fff", 
                    border: "none", 
                    padding: "12px", 
                    borderRadius: "8px", 
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer Section */}
      <footer style={{ 
        backgroundColor: "#0b1320", 
        color: "#94a3b8", 
        padding: "60px 8% 30px", 
        marginTop: "60px" 
      }}>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
          gap: "40px", 
          marginBottom: "40px" 
        }}>
          <div>
            <h3 style={{ color: "#fff", marginBottom: "15px" }}>Food Paradise</h3>
            <p style={{ lineHeight: "1.6" }}>Experience the finest cuisine with exceptional service. We serve freshness on every plate.</p>
          </div>
          
          <div>
            <h3 style={{ color: "#fff", marginBottom: "15px" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li><Link to="/" style={{ color: "#94a3b8", textDecoration: "none" }}>Home</Link></li>
              <li><Link to="/menu" style={{ color: "#94a3b8", textDecoration: "none" }}>Menu</Link></li>
              <li><Link to="/reservation" style={{ color: "#94a3b8", textDecoration: "none" }}>Reservation</Link></li>
              <li><Link to="/contact" style={{ color: "#94a3b8", textDecoration: "none" }}>Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ color: "#fff", marginBottom: "15px" }}>Contact Info</h3>
            <p style={{ margin: "5px 0" }}>Baishawpukur, CDA Road, G-block</p>
            <p style={{ margin: "5px 0" }}>Chittagong, Bangladesh</p>
            <p style={{ margin: "5px 0" }}>Phone: 019089808078</p>
            <p style={{ margin: "5px 0" }}>Owner: Fatema Sultana</p>
            <p style={{ margin: "5px 0" }}>ID: C221301</p>
          </div>
        </div>
        
        <div style={{ textAlign: "center", borderTop: "1px solid #1e293b", paddingTop: "20px", fontSize: "0.85rem" }}>
          © 2028 Food Paradise. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Wishlist;