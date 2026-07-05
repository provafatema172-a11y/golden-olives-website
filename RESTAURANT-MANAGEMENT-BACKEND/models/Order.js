import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    // আগের চেকআউট ফিল্ডগুলো
    customerName: { type: String, required: true },
    address: String,
    phone: String,
    
    // মেনু এবং চেকআউট উভয়ই এই 'items' এরে (Array) ব্যবহার করবে
    items: [{
        name: String,
        price: Number,
        quantity: Number,
        category: String
    }],
    
    total: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);