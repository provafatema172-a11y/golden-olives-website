import Navbar from "../Navbar/Navbar";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, cartTotal } = useCart();

  // দামকে সংখ্যায় রূপান্তর করার ফাংশন
  const parsePrice = (price) => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') return parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
    return 0;
  };

  return (
    <>
      <style>{`
        .cart-page-wrapper { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #121212; color: #ffffff; min-height: 100vh; padding-bottom: 80px; }
        .cart-section { padding: 60px 20px; }
        .cart-title { font-family: 'Playfair Display', serif; font-size: 2.6rem; color: #C5A059; text-align: center; margin-bottom: 40px; font-weight: 800; }
        .empty-cart-box { text-align: center; padding: 60px 30px; background: #1a1a1a; border-radius: 12px; border: 1px solid #333; }
        .cart-table-container { background: #1a1a1a; border-radius: 12px; padding: 20px; border: 1px solid #333; overflow-x: auto; }
        .cart-table { width: 100%; border-collapse: collapse; text-align: left; }
        .cart-table th { color: #C5A059; font-weight: 700; padding: 18px; text-transform: uppercase; font-size: 0.8rem; border-bottom: 2px solid #333; }
        .cart-table td { padding: 18px; color: #ffffff; border-bottom: 1px solid #333; }
        .remove-item-btn { background: transparent; color: #ff4d4d; border: 1px solid #ff4d4d; padding: 8px 16px; border-radius: 20px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .remove-item-btn:hover { background: #ff4d4d; color: white; }
        .checkout-summary-box { text-align: right; margin-top: 35px; padding-right: 10px; }
        .premium-cart-btn { background: #C5A059; color: #121212; border: none; padding: 14px 35px; border-radius: 30px; font-weight: 700; cursor: pointer; transition: 0.3s; text-decoration: none; display: inline-block; }
        .premium-cart-btn:hover { background: #b08d4b; }
      `}</style>

      <div className="cart-page-wrapper">
        <Navbar />
        <section className="cart-section" style={{ maxWidth: "950px", margin: "0 auto" }}>
          <h2 className="cart-title">Your Food Cart</h2>

          {!cart || cart.length === 0 ? (
            <div className="empty-cart-box">
              <h3>Your cart is empty! 🍽️</h3>
              <p style={{ color: "#aaaaaa", marginBottom: "25px" }}>Add some delicious items from our menu.</p>
              <Link to="/menu"><button className="premium-cart-btn">Explore Menu</button></Link>
            </div>
          ) : (
            <div>
              <div className="cart-table-container">
                <table className="cart-table">
                  <thead>
                    <tr>
                      <th>Food</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th style={{ textAlign: "center" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      const price = parsePrice(item.price);
                      return (
                        <tr key={item.id}>
                          <td style={{ fontWeight: "600" }}>{item.name}</td>
                          <td>৳{price.toFixed(2)}</td>
                          <td style={{ fontWeight: "700" }}>{item.quantity}</td>
                          <td style={{ fontWeight: "700" }}>৳{(price * item.quantity).toFixed(2)}</td>
                          <td style={{ textAlign: "center" }}>
                            <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="checkout-summary-box">
                {/* এখানেও parsePrice নিশ্চিত করা হয়েছে যেন NaN না আসে */}
                <h3 style={{ marginBottom: "20px" }}>
                  Grand Total: <span style={{ color: "#C5A059" }}>৳{(cartTotal || 0).toFixed(2)}</span>
                </h3>
                <Link to="/checkout"><button className="premium-cart-btn">Proceed to Checkout</button></Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export default Cart;