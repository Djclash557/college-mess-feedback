import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPage.css";
import { getApiUrl, getUploadsUrl } from "../config/api.js";

const stopwords = [
    "the", "was", "and", "but", "a", "of", "to", "is", "in", "for", "on", "with", "at", "by", "an", "be", "has", "it", "as", "or", "so", "if", "we", "us", "add", "more", "please", "overall"
];

function getAnalytics(feedback) {
    if (!feedback.length) return null;
    const avg = (arr) => (arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : "-");
    const foodArr = feedback.map(fb => Number(fb.foodQuality));
    const cleanArr = feedback.map(fb => Number(fb.cleanliness));
    const staffArr = feedback.map(fb => Number(fb.staff));

    // Word frequency in comments
    const wordCount = {};
    feedback.forEach(fb => {
        fb.comments.toLowerCase().split(/\W+/).forEach(word => {
            if (word && !stopwords.includes(word)) {
                wordCount[word] = (wordCount[word] || 0) + 1;
            }
        });
    });
    const sortedWords = Object.entries(wordCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    return {
        avgFood: avg(foodArr),
        avgClean: avg(cleanArr),
        avgStaff: avg(staffArr),
        topWords: sortedWords
    };
}

function AdminPage() {
    const [darkMode, setDarkMode] = useState(true); // Default to dark mode
    const navigate = useNavigate();
    const [mealType, setMealType] = useState("");
    const [year, setYear] = useState("");
    const [search, setSearch] = useState("");
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
        return () => document.body.classList.remove("dark-mode");
    }, [darkMode]);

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

    const handleLogout = () => {
        localStorage.removeItem("isAdmin");
        navigate("/admin-login");
    };

    const handleStatusUpdate = async (feedbackId, newStatus) => {
        try {
            const response = await fetch(getApiUrl(`/api/feedback/${feedbackId}/status`), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status: newStatus }),
            });

            const result = await response.json();

            if (result.success) {
                // Update local state
                setFeedbacks(prev =>
                    prev.map(fb =>
                        fb._id === feedbackId
                            ? { ...fb, status: newStatus }
                            : fb
                    )
                );
            } else {
                alert("Failed to update status: " + result.message);
            }
        } catch (error) {
            console.error("Status update error:", error);
            alert("Network error. Please try again.");
        }
    };

    const filteredFeedback = feedbacks.filter((fb) => {
        const matchesMeal = mealType ? fb.mealType === mealType : true;
        const matchesYear = year ? fb.roll === year : true;
        const matchesSearch =
            search.trim() === "" ||
            fb.name.toLowerCase().includes(search.toLowerCase()) ||
            fb.comments.toLowerCase().includes(search.toLowerCase());
        return matchesMeal && matchesYear && matchesSearch;
    });

    const analytics = getAnalytics(filteredFeedback);

    return (
        <div className="admin-container">
            <button
                className="logout-btn-admin"
                onClick={handleLogout}
            >
                Logout
            </button>
            <button
                className="toggle-btn-admin"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label="Toggle dark mode"
            >
                {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <div className="admin-content">
                <h1 className="admin-title">Admin Dashboard - Feedback Submissions</h1>

                {error && (
                    <div className="error-message" style={{
                        background: "#fee",
                        color: "#c53030",
                        padding: "12px",
                        borderRadius: "6px",
                        marginBottom: "16px",
                        border: "1px solid #feb2b2"
                    }}>
                        {error}
                    </div>
                )}

                {/* Analytics Section */}
                <div className="analytics-box">
                    <h2>Analytics</h2>
                    {analytics ? (
                        <>
                            <div className="analytics-row">
                                <div>Average Food Quality: <b>{analytics.avgFood}</b></div>
                                <div>Average Cleanliness: <b>{analytics.avgClean}</b></div>
                                <div>Average Staff: <b>{analytics.avgStaff}</b></div>
                            </div>
                            <div>Most Common Words in Comments: {analytics.topWords.length ? analytics.topWords.map(([word, count]) => (
                                <span key={word} style={{ marginRight: 12 }}><b>{word}</b> ({count})</span>
                            )) : <span>-</span>}</div>
                        </>
                    ) : (
                        <div style={{ color: "#a0aec0" }}>No data to analyze.</div>
                    )}
                </div>

                <div className="filters-row">
                    <select
                        value={mealType}
                        onChange={(e) => setMealType(e.target.value)}
                    >
                        <option value="">All Meal Types</option>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Snacks</option>
                        <option>Dinner</option>
                    </select>
                    <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    >
                        <option value="">All Years</option>
                        <option>1st</option>
                        <option>2nd</option>
                        <option>3rd</option>
                        <option>4th</option>
                    </select>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or comment"
                    />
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
                        Refresh
                    </button>
                </div>

                <div className="admin-table-wrapper">
                    <div className="admin-table-container-wrapper">
                        <div className="scroll-cue">Scroll horizontally to see all columns.</div>
                        <div className="admin-table-container">
                            {loading ? (
                                <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
                                    Loading feedback...
                                </div>
                            ) : (
                                <table className="admin-table">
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
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredFeedback.length === 0 ? (
                                            <tr>
                                                <td colSpan={13} className="no-feedback">
                                                    No feedback found.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredFeedback.map((fb) => (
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
                                                                        width: "60px",
                                                                        height: "60px",
                                                                        objectFit: "cover",
                                                                        borderRadius: "6px",
                                                                        boxShadow: "0 2px 8px rgba(49,130,206,0.10)",
                                                                        cursor: "pointer"
                                                                    }}
                                                                />
                                                            </a>
                                                        ) : (
                                                            <span style={{ color: "#999" }}>No photo</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <span style={{
                                                            padding: "4px 8px",
                                                            borderRadius: "12px",
                                                            fontSize: "0.8rem",
                                                            fontWeight: "500",
                                                            background:
                                                                fb.status === "Marked" ? "#d4edda" :
                                                                    fb.status === "In Progress" ? "#fff3cd" : "#f8d7da",
                                                            color:
                                                                fb.status === "Marked" ? "#155724" :
                                                                    fb.status === "In Progress" ? "#856404" : "#721c24"
                                                        }}>
                                                            {fb.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <select
                                                            value={fb.status}
                                                            onChange={(e) => handleStatusUpdate(fb._id, e.target.value)}
                                                            style={{
                                                                padding: "4px 8px",
                                                                borderRadius: "4px",
                                                                border: "1px solid #ddd",
                                                                fontSize: "0.8rem"
                                                            }}
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="In Progress">In Progress</option>
                                                            <option value="Marked">Marked</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPage; 