import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "https://trade-axis-backend.vercel.app/login",
                { email, password },
                { withCredentials: true }
            );

            if (res.data.success) {
                window.location.href = "https://trade-axis-dashboard.vercel.app";
            }

        } catch (error) {

            alert(error.response?.data?.message || "Login failed");

        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <Link to="/" className="auth-close" aria-label="Close">
                    &times;
                </Link>

                <div className="auth-brand">ZERODHA</div>

                <h2>Welcome back</h2>

                <p className="auth-subtitle">
                    Login to your trading account
                </p>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>

                </form>

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/signup">Sign up</Link>
                </p>

            </div>
        </div>
    );
};

export default Login;