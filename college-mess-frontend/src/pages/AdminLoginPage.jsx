import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLoginPage.css";

function AdminLoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === "admin" && password === "admin123") {
            localStorage.setItem("isAdmin", "true");
            setError("");
            navigate("/admin");
        } else {
            setError("Invalid username or password");
        }
    };

    return (
        <div className="admin-login-container">
            <form
                onSubmit={handleSubmit}
                className="admin-login-form"
            >
                <h2>Admin Login</h2>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                {error && <div className="admin-login-error">{error}</div>}
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default AdminLoginPage; 