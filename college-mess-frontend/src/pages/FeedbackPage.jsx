import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FeedbackPage.css";
import { getApiUrl } from "../config/api.js";

function getToday() {
    return new Date().toISOString().slice(0, 10);
}

function FeedbackPage(props) {
    const [form, setForm] = useState({
        mealType: "Lunch",
        date: getToday(),
        hostel: "",
        name: "",
        roll: "",
        recommend: "Yes",
        favoriteDish: "",
        photo: null,
        foodQuality: 3,
        cleanliness: 3,
        staff: 3,
        comments: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [showWarning, setShowWarning] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionMessage, setSubmissionMessage] = useState("");
    const [submissionError, setSubmissionError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === "file") {
            setForm((prev) => ({ ...prev, [name]: files[0] }));
        } else {
            setForm((prev) => ({ ...prev, [name]: value }));
        }
        setShowWarning(false); // Hide warning on any change
        setSubmissionError(""); // Clear any previous errors
    };

    // Validation: required fields must not be empty
    const isFormValid = () => {
        return (
            form.mealType &&
            form.date &&
            form.hostel.trim() !== "" &&
            form.name.trim() !== "" &&
            form.roll.trim() !== "" &&
            form.foodQuality &&
            form.cleanliness &&
            form.staff &&
            form.comments.trim() !== ""
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid()) {
            setShowWarning(true);
            return;
        }

        setShowWarning(false);
        setIsSubmitting(true);
        setSubmissionError("");

        try {
            // Create FormData for file upload
            const formData = new FormData();
            formData.append("name", form.name);
            formData.append("roll", form.roll);
            formData.append("hostel", form.hostel);
            formData.append("mealType", form.mealType);
            formData.append("date", form.date);
            formData.append("foodQuality", form.foodQuality);
            formData.append("cleanliness", form.cleanliness);
            formData.append("staff", form.staff);
            formData.append("comments", form.comments);
            formData.append("favoriteDish", form.favoriteDish || "");

            if (form.photo) {
                formData.append("photo", form.photo);
            }

            const response = await fetch(getApiUrl("/api/feedback"), {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                setSubmissionMessage(result.message);
                setSubmitted(true);

                // Reset form (except mealType and date)
                setForm((prev) => ({
                    ...prev,
                    hostel: "",
                    name: "",
                    roll: "",
                    recommend: "Yes",
                    favoriteDish: "",
                    photo: null,
                    foodQuality: 3,
                    cleanliness: 3,
                    staff: 3,
                    comments: "",
                }));
            } else {
                setSubmissionError(result.message || "Failed to submit feedback");
            }
        } catch (error) {
            console.error("Submission error:", error);
            setSubmissionError("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeModal = () => {
        setSubmitted(false);
        setSubmissionMessage("");
    };

    return (
        <div className="feedback-container" style={{ fontSize: "1.18rem" }}>
            {submitted && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Thank You!</h2>
                        <p>{submissionMessage}</p>
                        <button className="modal-close-btn" onClick={closeModal}>
                            Close
                        </button>
                    </div>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="feedback-form"
                style={{ fontSize: "1.15rem" }}
            >
                {showWarning && (
                    <div className="warning-message">
                        Please fill all the required fields before submitting.
                    </div>
                )}

                {submissionError && (
                    <div className="error-message" style={{
                        background: "#fee",
                        color: "#c53030",
                        padding: "12px",
                        borderRadius: "6px",
                        marginBottom: "16px",
                        border: "1px solid #feb2b2"
                    }}>
                        {submissionError}
                    </div>
                )}

                <div style={{ marginBottom: 24, textAlign: "center" }}>
                    <h1 style={{ color: "var(--accent)", fontWeight: 700, fontSize: "1.6rem", margin: 0 }}>
                        Welcome to the Feedback Page
                    </h1>
                    <p style={{ color: "var(--secondary-text)", marginTop: 8, marginBottom: 0, fontSize: "1.05rem" }}>
                        Please share your honest feedback to help us improve the mess experience!
                    </p>
                </div>
                <h2>Mess Feedback Form</h2>
                <label>
                    Meal Type:
                    <select
                        name="mealType"
                        value={form.mealType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Meal</option>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Snacks</option>
                        <option>Dinner</option>
                    </select>
                </label>
                <label>
                    Date:
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Hostel:
                    <input
                        type="text"
                        name="hostel"
                        value={form.hostel}
                        onChange={handleChange}
                        placeholder="Your hostel or block"
                        required
                    />
                </label>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                    />
                </label>
                <label>
                    Your Year:
                    <input
                        type="text"
                        name="roll"
                        value={form.roll}
                        onChange={handleChange}
                        placeholder="Your year"
                        required
                    />
                </label>
                <label>
                    Favorite Dish Today:
                    <input
                        type="text"
                        name="favoriteDish"
                        value={form.favoriteDish}
                        onChange={handleChange}
                        placeholder="Your favorite dish today"
                    />
                </label>
                <label>
                    Upload Photo (optional):
                    <input
                        type="file"
                        name="photo"
                        accept="image/*"
                        onChange={handleChange}
                    />
                    {form.photo && (
                        <div style={{ marginTop: "8px", fontSize: "0.9rem", color: "#666" }}>
                            Selected: {form.photo.name}
                        </div>
                    )}
                </label>
                <label>
                    Food Quality:
                    <input
                        type="range"
                        min="1"
                        max="5"
                        name="foodQuality"
                        value={form.foodQuality}
                        onChange={handleChange}
                        required
                    />
                    <span style={{ marginLeft: 8 }}>{form.foodQuality}</span>
                </label>
                <label>
                    Cleanliness:
                    <input
                        type="range"
                        min="1"
                        max="5"
                        name="cleanliness"
                        value={form.cleanliness}
                        onChange={handleChange}
                        required
                    />
                    <span style={{ marginLeft: 8 }}>{form.cleanliness}</span>
                </label>
                <label>
                    Staff Behavior:
                    <input
                        type="range"
                        min="1"
                        max="5"
                        name="staff"
                        value={form.staff}
                        onChange={handleChange}
                        required
                    />
                    <span style={{ marginLeft: 8 }}>{form.staff}</span>
                </label>
                <label>
                    Additional Comments:
                    <textarea
                        name="comments"
                        value={form.comments}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Your suggestions or complaints..."
                        required
                    />
                </label>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                        opacity: isSubmitting ? 0.7 : 1,
                        cursor: isSubmitting ? "not-allowed" : "pointer"
                    }}
                >
                    {isSubmitting ? "Submitting..." : "Submit Feedback"}
                </button>
                <Link to="/feedback-responses" style={{ display: "block", width: "100%", marginTop: 12 }}>
                    <button
                        type="button"
                        className="show-responses-btn"
                    >
                        Show Responses
                    </button>
                </Link>
            </form>
        </div>
    );
}

export default FeedbackPage; 