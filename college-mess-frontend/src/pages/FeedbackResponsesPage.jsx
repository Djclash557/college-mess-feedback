import React, { useState, useEffect } from "react";
import "./FeedbackResponsesPage.css";
import { getApiUrl, getUploadsUrl } from "../config/api.js";

function FeedbackResponsesPage() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            setLoading(true);
            const response = await fetch(getApiUrl("/api/feedback"));
            const result = await response.json();

            if (result.success) {
                setFeedbacks(result.data);
            } else {
                setError("Failed to fetch feedback");
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setError("Network error. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="feedback-responses-container">
                <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
                    Loading feedback responses...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="feedback-responses-container">
                <div style={{
                    textAlign: "center",
                    padding: "40px",
                    color: "#c53030",
                    background: "#fee",
                    borderRadius: "8px",
                    border: "1px solid #feb2b2"
                }}>
                    Error: {error}
                    <br />
                    <button
                        onClick={fetchFeedbacks}
                        style={{
                            marginTop: "16px",
                            padding: "8px 16px",
                            background: "var(--accent)",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer"
                        }}
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="feedback-responses-container">
            <h1 className="feedback-responses-title">
                All Feedback Responses
            </h1>

            {feedbacks.length === 0 ? (
                <div style={{
                    textAlign: "center",
                    padding: "40px",
                    color: "#666",
                    background: "#f7fafc",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0"
                }}>
                    No feedback responses yet. Be the first to submit feedback!
                </div>
            ) : (
                <div className="feedback-responses-table-wrapper">
                    <div style={{ marginBottom: "16px", textAlign: "right" }}>
                        <button
                            onClick={fetchFeedbacks}
                            style={{
                                padding: "8px 16px",
                                background: "var(--accent)",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer"
                            }}
                        >
                            Refresh Data
                        </button>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table className="feedback-responses-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Year</th>
                                    <th>Hostel</th>
                                    <th>Meal Type</th>
                                    <th>Date</th>
                                    <th>Food Quality</th>
                                    <th>Cleanliness</th>
                                    <th>Staff</th>
                                    <th>Comments</th>
                                    <th>Favorite Dish</th>
                                    <th>Photo</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {feedbacks.map((fb) => (
                                    <tr key={fb._id}>
                                        <td>{fb.name}</td>
                                        <td>{fb.roll}</td>
                                        <td>{fb.hostel}</td>
                                        <td>{fb.mealType}</td>
                                        <td>{fb.date}</td>
                                        <td>{fb.foodQuality}</td>
                                        <td>{fb.cleanliness}</td>
                                        <td>{fb.staff}</td>
                                        <td style={{ maxWidth: "200px", wordWrap: "break-word" }}>
                                            {fb.comments}
                                        </td>
                                        <td>{fb.favoriteDish || "-"}</td>
                                        <td>
                                            {fb.photo ? (
                                                <a
                                                    href={getUploadsUrl(fb.photo)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{ textDecoration: "none" }}
                                                >
                                                    <img
                                                        src={getUploadsUrl(fb.photo)}
                                                        alt="Feedback"
                                                        style={{
                                                            width: "50px",
                                                            height: "50px",
                                                            objectFit: "cover",
                                                            borderRadius: "6px",
                                                            boxShadow: "0 2px 8px rgba(49,130,206,0.10)",
                                                            cursor: "pointer"
                                                        }}
                                                    />
                                                </a>
                                            ) : (
                                                <span style={{ color: "#999", fontSize: "0.9rem" }}>No photo</span>
                                            )}
                                        </td>
                                        <td className={
                                            fb.status === "Marked"
                                                ? "status-marked"
                                                : fb.status === "In Progress"
                                                    ? "status-progress"
                                                    : "status-pending"
                                        }>{fb.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default FeedbackResponsesPage; 