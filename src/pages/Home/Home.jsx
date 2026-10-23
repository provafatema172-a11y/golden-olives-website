import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

function Home() {
  const { addToCart } = useCart();

  const signatureDishes = [
    { id: 1, name: "Premium Truffle Pizza", desc: "Fresh mozzarella, wild mushrooms, and rich white truffle oil.", price: "$15.00", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600" },
    { id: 2, name: "Angus BBQ Burger", desc: "Smoked angus beef patty layered with aged cheddar and BBQ glaze.", price: "$10.00", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
    { id: 3, name: "Creamy Cheese Pasta", desc: "Artisanal fettuccine in a rich parmesan cream sauce with herbs.", price: "$12.00", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600" }
  ];

  return (
    <div style={{ backgroundColor: "#121212", color: "#ffffff", minHeight: "100vh", fontFamily: "'Montserrat', sans-serif" }}>
      <Navbar />

      {/* Hero Section */}
      <section style={{ height: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", background: "linear-gradient(rgba(18,18,18,0.7), rgba(18,18,18,0.7)), url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1600') center/cover" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "4rem", color: "#C5A059" }}>Culinary Excellence</h1>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <Link to="/menu" style={{ background: "#C5A059", color: "#121212", padding: "15px 30px", textDecoration: "none", fontWeight: "700", borderRadius: "5px" }}>EXPLORE MENU</Link>
          <Link to="/reservation" style={{ background: "transparent", border: "2px solid #C5A059", color: "#C5A059", padding: "13px 30px", textDecoration: "none", fontWeight: "700", borderRadius: "5px" }}>RESERVATION TABLE</Link>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section style={{ display: "flex", justifyContent: "space-around", background: "#1a1a1a", maxWidth: "1000px", margin: "-50px auto 80px auto", padding: "40px", borderRadius: "10px", border: "1px solid #333" }}>
        <div style={{ textAlign: "center" }}><h2 style={{ color: "#C5A059", margin: "0" }}>05</h2><p>Michelin Chefs</p></div>
        <div style={{ textAlign: "center" }}><h2 style={{ color: "#C5A059", margin: "0" }}>30 Min</h2><p>Express Delivery</p></div>
        <div style={{ textAlign: "center" }}><h2 style={{ color: "#C5A059", margin: "0" }}>15K+</h2><p>Happy Diners</p></div>
      </section>

      {/* Signature Dishes */}
      <section style={{ padding: "0 8% 80px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#C5A059", textAlign: "center", fontSize: "3rem", marginBottom: "50px" }}>Signature Delights</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
          {signatureDishes.map((dish) => (
            <div key={dish.id} style={{ background: "#1a1a1a", padding: "20px", border: "1px solid #333", borderRadius: "8px" }}>
              <img src={dish.img} alt={dish.name} style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "5px" }} />
              <h3 style={{ color: "#C5A059", marginTop: "15px" }}>{dish.name}</h3>
              <p style={{ color: "#aaa", fontSize: "0.9rem" }}>{dish.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
                <span style={{ fontWeight: "700" }}>{dish.price}</span>
                <button onClick={() => addToCart(dish)} style={{ background: "#C5A059", border: "none", padding: "5px 15px", cursor: "pointer", fontWeight: "600" }}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section style={{ padding: "80px 8%", background: "#0a0a0a", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#C5A059" }}>What Our Customers Say</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", marginTop: "40px" }}>
          <div style={{ background: "#1a1a1a", padding: "30px", borderRadius: "10px", border: "1px solid #333" }}>⭐⭐⭐⭐⭐ <p>"Best food in town!"</p> <h4>Mohammad Rahman</h4></div>
          <div style={{ background: "#1a1a1a", padding: "30px", borderRadius: "10px", border: "1px solid #333" }}>⭐⭐⭐⭐⭐ <p>"Grilled Salmon is divine."</p> <h4>Fatima Khan</h4></div>
          <div style={{ background: "#1a1a1a", padding: "30px", borderRadius: "10px", border: "1px solid #333" }}>⭐⭐⭐⭐ <p>"Quick delivery, great taste!"</p> <h4>Ahmed Ali</h4></div>
        </div>
      </section>

      {/* Promo Banner */}
      <section style={{ background: "#C5A059", color: "#121212", padding: "60px 8%", textAlign: "center", margin: "50px 8%", borderRadius: "10px" }}>
        <h2 style={{ fontSize: "2rem" }}>First Order? Get 50৳ OFF!</h2>
        <Link to="/menu" style={{ color: "#121212", fontWeight: "700", textDecoration: "underline", fontSize: "1.2rem" }}>START ORDERING</Link>
      </section>

      {/* Footer */}
      <footer style={{ padding: "80px 8%", borderTop: "1px solid #333", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "40px", background: "#050505" }}>
        <div>
          <h3 style={{ color: "#C5A059" }}>Food Paradise</h3>
          <p>Experience the finest cuisine with exceptional service. We serve freshness on every plate.</p>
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
          <p style={{ margin: "0 0 10px 0" }}>Baishawpukur, CDA Road, G-block<br />Chittagong, Bangladesh</p>
          <p style={{ margin: "0 0 10px 0" }}>Phone: 019089808078</p>
          <p style={{ margin: "0 0 10px 0" }}>Owner: Fatema Sultana</p>
          <p style={{ margin: "0", color: "#ffffff", fontWeight: "bold" }}>ID: C123456789</p>
        </div>
      </footer>
    </div>
  );
}
export default Home;