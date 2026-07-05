import Navbar from "../Navbar/Navbar";
import { useCart } from "../../context/CartContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cartTotal, clearCart, cart = [] } = useCart();
  const navigate = useNavigate();

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    
    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const userEmail = user ? user.email : "guest@example.com";

    const formData = new FormData(e.target);
    const orderData = {
      customerName: formData.get("name"),
      email: userEmail,
      phone: formData.get("phone"),
      address: formData.get("address"),
      instructions: formData.get("instructions"),
      items: cart,
      total: cartTotal,
      paymentMethod: formData.get("pay") 
    };

    try {
      await axios.post("http://localhost:5005/api/place-order", orderData);
      alert("🎉 Order Placed Successfully!");
      clearCart();
      navigate("/");
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order.");
    }
  };

  return (
    <>
      <style>{`
        .checkout-page-wrapper { font-family: 'Montserrat', sans-serif; background: #121212; color: #ffffff; min-height: 100vh; padding-bottom: 50px; }
        .main-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 40px; padding: 40px 8%; }
        .section-card { background: #1a1a1a; padding: 30px; border-radius: 8px; border: 1px solid #333; margin-bottom: 20px; }
        .input-group { margin-bottom: 15px; }
        .input-group label { display: block; font-weight: 600; margin-bottom: 5px; color: #C5A059; }
        .input-field { width: 100%; padding: 12px; background: #0a0a0a; border: 1px solid #333; border-radius: 5px; color: white; box-sizing: border-box; }
        .payment-option { border: 1px solid #333; padding: 15px; border-radius: 5px; margin-bottom: 10px; display: flex; align-items: center; gap: 10px; cursor: pointer; background: #1a1a1a; color: #fff; width: 100%; box-sizing: border-box; }
        .place-order-btn { width: 100%; background: #C5A059; color: #121212; padding: 15px; border: none; border-radius: 5px; font-weight: 700; cursor: pointer; transition: 0.3s; margin-top: 20px; }
        .place-order-btn:hover { background: #b08d4b; }
        h1, h3 { color: #C5A059; font-family: 'Playfair Display', serif; }
        .order-item { display: flex; justify-content: space-between; color: #aaa; margin-bottom: 10px; }
      `}</style>

      <div className="checkout-page-wrapper">
        <Navbar />
        <form onSubmit={handleCheckoutSubmit} className="main-layout">
          <div>
            <h1>Checkout</h1>
            <div className="section-card">
              <h3>Delivery Information</h3>
              <div className="input-group"><label>Full Name *</label><input type="text" name="name" className="input-field" required /></div>
              <div className="input-group"><label>Phone Number *</label><input type="text" name="phone" className="input-field" required maxLength="11" /></div>
              <div className="input-group"><label>Delivery Address *</label><textarea name="address" className="input-field" rows="3" required></textarea></div>
              <div className="input-group"><label>Special Instructions</label><input type="text" name="instructions" className="input-field" /></div>
            </div>

            <div className="section-card">
              <h3>Payment Method</h3>
              <label className="payment-option"><input type="radio" name="pay" value="Cash on Delivery" defaultChecked /> Cash on Delivery</label>
              <label className="payment-option"><input type="radio" name="pay" value="Bkash" /> Bkash</label>
              <label className="payment-option"><input type="radio" name="pay" value="Credit/Debit Card" /> Credit/Debit Card</label>
            </div>
          </div>

          <div className="section-card">
            <h3>Order Summary</h3>
            <div style={{borderTop: '1px solid #333', marginTop: '10px', paddingTop: '10px'}}>
              {cart.map((item, index) => (
                <div key={index} className="order-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <h3 style={{display:'flex', justifyContent:'space-between', marginTop:'20px'}}><span>Total:</span> <span>৳{cartTotal.toFixed(2)}</span></h3>
            <button type="submit" className="place-order-btn">Place Order</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Checkout;