import { useState } from "react";
import Navbar from "../Navbar/Navbar";
import { useCart } from "../../context/CartContext";

const categoryData = {
  Cake: ["Red Velvet Delight", "Choco Lava Lava", "Black Forest Dream", "Blueberry Cheesecake", "Vanilla Cloud", "Caramel Drip", "Strawberry Shortcake", "Nutty Fudge"],
  Burger: ["Smokey BBQ Beef", "Spicy Chicken Zinger", "Classic Cheese Blast", "Double Decker Tower", "Veggie Supreme", "Jalapeno Fire"],
  Pizza: ["Margherita Gold", "Pepperoni Feast", "BBQ Chicken Fusion", "Four Cheese Magic", "Spicy Garlic Prawn"],
  Drinks: ["Mint Mojito Cooler", "Mango Lassi Classic", "Iced Cold Coffee", "Blue Lagoon", "Berry Smoothie", "Choco Frappe", "Lemon Mint Fizz"],
  Others: ["Garlic Butter Naan", "Spicy Wings", "French Fries", "Alfredo Pasta", "Nachos Deluxe"]
};

const allItems = Object.keys(categoryData).flatMap((cat) => 
  categoryData[cat].map((name, i) => ({
    id: `${cat}-${i}`,
    name: name,
    category: cat,
    price: Math.floor(Math.random() * 300) + 150,
    img: `/images/${name}.jpg` 
  }))
);

function Menu() {
  const { cart, addToCart, clearCart } = useCart(); 
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addedItems, setAddedItems] = useState({});

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItems(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAddedItems(prev => ({ ...prev, [item.id]: false })), 1200);
  };

  const handleCheckout = async () => {
    if (!cart || cart.length === 0) {
        alert("আপনার কার্ট খালি!");
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
        const response = await fetch('http://localhost:5000/api/place-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                customerName: "Guest User",
                items: cart.map(item => ({ 
                    name: item.name, 
                    price: item.price, 
                    quantity: item.quantity, 
                    category: item.category 
                })),
                total: totalAmount
            })
        });
        
        if (response.ok) {
            alert("অর্ডার সফল হয়েছে!");
            clearCart();
        } else {
            alert("অর্ডার পাঠাতে সমস্যা হয়েছে।");
        }
    } catch (error) {
        alert("সার্ভারে কানেক্ট করা যাচ্ছে না!");
    }
  };

  const filteredItems = allItems.filter(item => 
    (selectedCategory === "All" || item.category === selectedCategory) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="menu-wrapper">
      <style>{`
        .menu-wrapper { background: #121212; min-height: 100vh; padding: 120px 20px 80px; color: #ffffff; font-family: 'Montserrat', sans-serif; }
        .controls { display: flex; justify-content: center; gap: 15px; margin-bottom: 50px; flex-wrap: wrap; }
        .search-input { padding: 12px 20px; border-radius: 5px; border: 1px solid #333; background: #1a1a1a; color: white; width: 300px; }
        .cat-btn { padding: 10px 20px; border: 1px solid #C5A059; background: transparent; color: #C5A059; cursor: pointer; border-radius: 5px; transition: 0.3s; }
        .cat-btn.active { background: #C5A059; color: #121212; font-weight: bold; }
        .food-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 25px; max-width: 1200px; margin: 0 auto; }
        .card { background: #1a1a1a; padding: 15px; border-radius: 10px; border: 1px solid #333; transition: 0.3s; }
        .card:hover { transform: translateY(-5px); border-color: #C5A059; }
        .img-container { width: 100%; height: 180px; border-radius: 8px; overflow: hidden; margin-bottom: 15px; background: #222; }
        .card img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .add-btn { background: #C5A059; border: none; padding: 10px; width: 100%; color: #000; font-weight: 700; cursor: pointer; border-radius: 5px; margin-top: 10px; }
        .add-btn.clicked { background: #fff; }
      `}</style>
      
      <Navbar />
      <div className="controls">
        <input className="search-input" placeholder="Search food..." onChange={(e) => setSearchTerm(e.target.value)} />
        {["All", "Cake", "Burger", "Pizza", "Drinks", "Others"].map(cat => (
          <button key={cat} className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`} onClick={() => setSelectedCategory(cat)}>
            {cat}
          </button>
        ))}
        <button className="cat-btn" onClick={handleCheckout} style={{backgroundColor: '#C5A059', color: '#000'}}>Checkout</button>
      </div>

      <div className="food-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="card">
            <div className="img-container">
              <img src={item.img} alt={item.name} onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x300?text=Food+Image"; }} />
            </div>
            <h3 style={{ color: '#C5A059', marginBottom: '5px' }}>{item.name}</h3>
            <p style={{ color: '#888', fontSize: '0.8rem' }}>{item.category}</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.1rem', margin: '10px 0' }}>৳{item.price}</p>
            <button className={`add-btn ${addedItems[item.id] ? 'clicked' : ''}`} onClick={() => handleAddToCart(item)}>
              {addedItems[item.id] ? "Added!" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;