import React, { useEffect, useState } from "react";
import biasLogo from "../assets/bias-logo.jpg"; // Use the BIAS logo
import { Link } from "react-router-dom";
import "./HomePage.css";

const messMenu = {
    monday: {
        breakfast: "Paneer Bhurji, Plain Paratha, Coffee",
        lunch: "Rajma, Roti, Rice, Bhujia, Mixed Veg, Paratha",
        tea: "Bread Pakora, Lassi",
        dinner: "Arhar Dal Tadka, Roti, Rice, Mixed Veg"
    },
    tuesday: {
        breakfast: "Dry Potato sabzi, Plain Paratha, Tea, Yogurt",
        lunch: "Fried Rice, Roti, Raita, Seasonal Veg",
        tea: "Mathri, Tea",
        dinner: "Potato, Tomato, Mixed Veg, Roti, Rice"
    },
    wednesday: {
        breakfast: "Puri, Potato, Tomato, Tea",
        lunch: "Kadhi, Roti, Rice, Potato, Mixed Veg",
        tea: "Samosa, Tea",
        dinner: "Paneer, Mixed Veg, Roti, Rice"
    },
    thursday: {
        breakfast: "Pav Bhaji, Tea",
        lunch: "Chana, Roti, Rice, Seasonal Veg",
        tea: "Patties, Namkeen, Juice",
        dinner: "Chhole, Potato Bhujia, Curd, Rice"
    },
    friday: {
        breakfast: "Potato Paratha, Butter, Tea",
        lunch: "Rajma, Roti, Rice, Seasonal Veg, Raita",
        tea: "Pakori, Tea, Chutney",
        dinner: "Kadai Paneer/Egg Curry, Rice, Roti"
    },
    saturday: {
        breakfast: "Paneer Paratha, Butter, Tea",
        lunch: "Moong Dal, Roti, Seasonal Veg",
        tea: " Cream Bun, Tea",
        dinner: "Kala Chana, Seasonal Veg, Roti, Rice"
    },
    sunday: {
        breakfast: "Chhole, Bhature, Tea",
        lunch: "Dal Makhani, Rice, Papad, Curd, Fried Rice, Green Chutney",
        tea: "Off",
        dinner: "Special Dal Tadka, Mixed Veg, Roti, Rice, Jeera Rice, Sweet"
    }
};

function getTodayMenu() {
    const days = [
        "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"
    ];
    const today = days[new Date().getDay()];
    return messMenu[today];
}

function HomePage() {
    const [darkMode, setDarkMode] = useState(true); // Default to dark mode
    const todayMenu = getTodayMenu();

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
        // Clean up on unmount
        return () => document.body.classList.remove("dark-mode");
    }, [darkMode]);

    return (
        <div className="home-container">
            <button
                className="toggle-btn"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label="Toggle dark mode"
            >
                {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <img src={biasLogo} alt="College Logo" className="home-logo" />
            <h1 className="home-title">Welcome to the College Mess Feedback Portal</h1>
            <p className="home-desc">We value your feedback to improve our mess services!</p>
            <section className="menu-section">
                <h2>Today's Menu</h2>
                <ul className="menu-list">
                    <li><b>Breakfast:</b> {todayMenu.breakfast}</li>
                    <li><b>Lunch:</b> {todayMenu.lunch}</li>
                    <li><b>Tea Time:</b> {todayMenu.tea}</li>
                    <li><b>Dinner:</b> {todayMenu.dinner}</li>
                </ul>
            </section>
            <Link to="/feedback">
                <button className="feedback-btn">
                    Give Feedback
                </button>
            </Link>
        </div>
    );
}

export default HomePage; 