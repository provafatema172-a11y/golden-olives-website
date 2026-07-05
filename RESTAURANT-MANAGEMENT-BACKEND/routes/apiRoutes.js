import express from 'express';
import Order from '../models/Order.js';
import Reservation from '../models/Reservation.js';
import User from '../models/User.js';

const router = express.Router();

// টেস্ট রাউট (এটি ব্রাউজারে কাজ করবে)
router.get('/test', (req, res) => {
    res.json({ message: "API is working perfectly!" });
});

// Order রাউট
router.post('/checkout', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully!" });
    } catch (err) { res.status(500).json(err); }
});

// Reservation রাউট
router.post('/reserve', async (req, res) => {
    try {
        const newRes = new Reservation(req.body);
        await newRes.save();
        res.status(201).json({ message: "Table Reserved successfully!" });
    } catch (err) { res.status(500).json(err); }
});

export default router;