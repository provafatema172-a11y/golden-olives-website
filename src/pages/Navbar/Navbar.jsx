import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;

  // ইউজার লগইন স্ট্যাটাস চেক
  const isLoggedIn = !!localStorage.getItem("user"); 

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Food Paradise</div>
      
      {/* মেইন নেভিগেশন লিঙ্কসমূহ */}
      <div style={styles.navLinks}>
        <Link to="/" style={{...styles.link, color: isActive('/') ? '#C5A059' : '#fff'}}>Home</Link>
        <Link to="/menu" style={{...styles.link, color: isActive('/menu') ? '#C5A059' : '#fff'}}>Menu</Link>
        <Link to="/reservation" style={{...styles.link, color: isActive('/reservation') ? '#C5A059' : '#fff'}}>Reservation Table</Link>
        <Link to="/about" style={{...styles.link, color: isActive('/about') ? '#C5A059' : '#fff'}}>About</Link>
        <Link to="/contact" style={{...styles.link, color: isActive('/contact') ? '#C5A059' : '#fff'}}>Contact</Link>
      </div>

      {/* ডান পাশের ইউজার অ্যাকশনসমূহ */}
      <div style={styles.rightLinks}>
        <Link to="/wishlist" style={styles.iconLink}><FaHeart /> Wishlist</Link>
        <Link to="/cart" style={styles.cartBtn}><FaShoppingCart /> Cart</Link>
        
        {/* লগইন স্ট্যাটাস অনুযায়ী ড্যাশবোর্ড অথবা লগইন বাটন */}
        {isLoggedIn ? (
          <>
            <Link to="/user-dashboard" style={{...styles.iconLink, color: '#C5A059'}}><FaUser /> Dashboard</Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.iconLink}><FaUser /> Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: { 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    padding: "20px 8%", 
    backgroundColor: "#121212", 
    position: "fixed", 
    top: 0, 
    left: 0,
    width: "100%", 
    zIndex: "1000", 
    borderBottom: "1px solid #333", 
    boxSizing: "border-box" 
  },
  logo: { 
    fontSize: "1.8rem", 
    fontWeight: "700", 
    color: "#C5A059", 
    fontFamily: "'Playfair Display', serif" 
  },
  navLinks: { 
    display: "flex", 
    gap: "25px", 
    alignItems: "center" 
  },
  rightLinks: { 
    display: "flex", 
    gap: "20px", 
    alignItems: "center" 
  },
  link: { 
    textDecoration: "none", 
    fontSize: "0.9rem", 
    fontWeight: "600", 
    fontFamily: "'Montserrat', sans-serif", 
    transition: "0.3s" 
  },
  iconLink: { 
    textDecoration: "none", 
    color: "#fff", 
    display: "flex", 
    alignItems: "center", 
    gap: "6px", 
    fontSize: "0.9rem", 
    fontWeight: "500", 
    transition: "0.3s" 
  },
  cartBtn: { 
    backgroundColor: "#C5A059", 
    color: "#121212", 
    padding: "8px 16px", 
    borderRadius: "5px", 
    textDecoration: "none", 
    fontWeight: "700", 
    fontSize: "0.9rem", 
    display: "flex", 
    alignItems: "center", 
    gap: "6px" 
  },
  logoutBtn: {
    backgroundColor: "transparent",
    border: "1px solid #C5A059",
    color: "#C5A059",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "600",
    transition: "0.3s"
  }
};

export default Navbar;