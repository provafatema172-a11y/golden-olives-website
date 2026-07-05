import mongoose from 'mongoose';
const resSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    phone: String,
    date: String,
    guests: String,
    time: String
});
export default mongoose.model('Reservation', resSchema);