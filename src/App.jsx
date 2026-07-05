import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

// আগের ইমপোর্টগুলো
import Home from "./pages/Home/Home.jsx";
import Menu from "./pages/Menu/Menu.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Reservation from "./pages/Reservation/Reservation.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import About from "./pages/About/About.jsx"; 
import Contact from "./pages/Contact/Contact.jsx"; 
import Wishlist from "./pages/Wishlist/Wishlist.jsx"; 
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";

// নতুন তৈরি করা পেজ ইমপোর্ট (আপনার ফাইল স্ট্রাকচার অনুযায়ী)
import UserDashboard from "./pages/UserDashboard/UserDashboard.jsx";
import TrackOrder from "./pages/TrackOrder/TrackOrder.jsx";

// Context Provider
import { CartProvider } from "./context/CartContext"; 

// ScrollToTop Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* অ্যাডমিন এবং ইউজার ড্যাশবোর্ড রাউট */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/track-order/:id" element={<TrackOrder />} />
      </Routes>
    </CartProvider>
  );
}

export default App;