import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
    name: { type: String, required: true },
    roll: { type: String, required: true }, // year/roll number
    hostel: { type: String, required: true },
    mealType: { type: String, required: true, enum: ['Breakfast', 'Lunch', 'Snacks', 'Dinner'] },
    date: { type: String, required: true },
    foodQuality: { type: Number, required: true, min: 1, max: 5 },
    cleanliness: { type: Number, required: true, min: 1, max: 5 },
    staff: { type: Number, required: true, min: 1, max: 5 },
    comments: { type: String, required: true },
    favoriteDish: { type: String },
    photo: { type: String }, // URL or filename
    status: { type: String, default: "Pending", enum: ["Pending", "In Progress", "Marked"] }
}, { timestamps: true });

export default mongoose.model("Feedback", FeedbackSchema); 