import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    roll: { type: String, required: true },
    hostel: { type: String, required: true },
    password: { type: String, required: true }, // hashed password
    isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", UserSchema);
