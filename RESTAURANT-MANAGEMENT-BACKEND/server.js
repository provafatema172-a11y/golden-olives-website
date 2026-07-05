import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- MongoDB Schemas ---

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
    customerName: String, email: String, phone: String, address: String, 
    items: Array, total: Number, paymentMethod: String, 
    status: { type: String, default: 'Pending' }, 
    createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);

// Reservation Schema
const reservationSchema = new mongoose.Schema({
    name: String, email: String, phone: String, date: String, guests: String, time: String,
    createdAt: { type: Date, default: Date.now }
});
const Reservation = mongoose.model('Reservation', reservationSchema);

// Contact Schema
const contactSchema = new mongoose.Schema({
    name: String, email: String, message: String,
    createdAt: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', contactSchema);

// --- API Routes ---

// 1. Auth Routes
app.post('/api/register', async (req, res) => {
    try { await new User(req.body).save(); res.status(201).json({ message: "Registration Success" }); }
    catch (err) { res.status(500).json({ error: "Email already exists!" }); }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, password });
        if (user) res.json({ success: true, name: user.name, email: user.email });
        else res.status(401).json({ success: false, message: "Invalid credentials" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 2. Order Routes (User & Admin)
app.post('/api/place-order', async (req, res) => {
    try { await new Order(req.body).save(); res.status(201).json({ message: "Order Placed" }); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

// ইউজারের নিজের অর্ডার দেখার জন্য
app.get('/api/orders', async (req, res) => {
    try {
        const { email } = req.query;
        const query = email ? { email } : {}; // ইমেইল থাকলে ওই ইউজারের অর্ডার, না থাকলে সব অর্ডার (Admin)
        const orders = await Order.find(query).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ট্র্যাকিং এর জন্য
app.get('/api/order/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        res.json(order);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// অ্যাডমিন স্ট্যাটাস আপডেট
app.put('/api/orders/:id', async (req, res) => {
    try {
        await Order.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.json({ message: "Updated" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 3. Reservation Routes
app.post('/api/reserve', async (req, res) => {
    try { await new Reservation(req.body).save(); res.status(201).json({ message: "Reserved" }); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/reservations', async (req, res) => {
    const data = await Reservation.find().sort({ createdAt: -1 });
    res.json(data);
});

// 4. Contact Routes
app.post('/api/contact', async (req, res) => {
    try { await new Contact(req.body).save(); res.status(201).json({ message: "Sent" }); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/messages', async (req, res) => {
    const data = await Contact.find().sort({ createdAt: -1 });
    res.json(data);
});

// 5. Users Route (Admin)
app.get('/api/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// 6. Delete Route (Admin)
app.delete('/api/:tab/:id', async (req, res) => {
    const { tab, id } = req.params;
    try {
        if (tab === 'orders') await Order.findByIdAndDelete(id);
        else if (tab === 'reservations') await Reservation.findByIdAndDelete(id);
        else if (tab === 'messages') await Contact.findByIdAndDelete(id);
        res.json({ message: "Deleted" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- DB Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/FoodParadiseDB");
        console.log("✅ MongoDB Connected!");
        app.listen(5005, () => console.log("🚀 Server running on port 5005"));
    } catch (err) {
        console.error("❌ Error:", err.message);
        setTimeout(connectDB, 5000);
    }
};

connectDB();