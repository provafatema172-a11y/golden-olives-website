import axios from 'axios';

// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * অর্ডার সাবমিট করার ফাংশন
 * @param {Object} orderData - অর্ডারের তথ্য যা ডাটাবেসে পাঠাবে
 */
export const handleOrder = async (orderData) => {
    try {
        // 🌟 ফিক্স: এখানে /place-order পাথটি ব্যবহার করুন (আপনার ব্যাকএন্ডের সাথে মিল রেখে)
        const response = await axios.post(`${API_BASE_URL}/place-order`, orderData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        // সফল হলে মেসেজ দেখাবে
        return response.data;
    } catch (error) {
        // এরর ডিটেইলস কনসোলে দেখাবে
        console.error("Order API Error Details:", error.response?.data || error.message);
        throw error;
    }
};