import express from "express";
import multer from "multer";
import Feedback from "../models/Feedback.js";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// Get current directory for file paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set up multer for file uploads (store in /uploads)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/"));
    },
    filename: (req, file, cb) => {
        // Create unique filename with timestamp and original extension
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `feedback-${uniqueSuffix}${ext}`);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        // Only allow image files
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// POST /api/feedback - Submit feedback (with optional photo)
router.post("/", upload.single("photo"), async (req, res) => {
    try {
        const {
            name,
            roll,
            hostel,
            mealType,
            date,
            foodQuality,
            cleanliness,
            staff,
            comments,
            favoriteDish
        } = req.body;

        // Validate required fields
        if (!name || !roll || !hostel || !mealType || !date || !foodQuality || !cleanliness || !staff || !comments) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        // Create feedback object
        const feedbackData = {
            name,
            roll,
            hostel,
            mealType,
            date,
            foodQuality: parseInt(foodQuality),
            cleanliness: parseInt(cleanliness),
            staff: parseInt(staff),
            comments,
            favoriteDish: favoriteDish || ""
        };

        // Add photo if uploaded
        if (req.file) {
            feedbackData.photo = req.file.filename;
            console.log("Photo uploaded:", req.file.filename);
            console.log("Photo path:", req.file.path);
        } else {
            console.log("No photo uploaded");
        }

        // Save to database
        console.log("Saving feedback data:", feedbackData);
        const feedback = new Feedback(feedbackData);
        await feedback.save();
        console.log("Feedback saved with ID:", feedback._id);

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully!",
            data: feedback
        });

    } catch (error) {
        console.error("Feedback submission error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to submit feedback. Please try again.",
            error: error.message
        });
    }
});

// GET /api/feedback - Admin fetch all feedback
router.get("/", async (req, res) => {
    try {
        const feedback = await Feedback.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error("Fetch feedback error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch feedback",
            error: error.message
        });
    }
});

// PUT /api/feedback/:id/status - Update feedback status
router.put("/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Pending", "In Progress", "Marked"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Must be Pending, In Progress, or Marked"
            });
        }

        const feedback = await Feedback.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        res.json({
            success: true,
            message: "Status updated successfully",
            data: feedback
        });

    } catch (error) {
        console.error("Status update error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update status",
            error: error.message
        });
    }
});



export default router; 