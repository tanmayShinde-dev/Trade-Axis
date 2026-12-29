import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {

    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "https://trade-axis-backend.vercel.app/signup",
                { email, username, password },
                { withCredentials: true }
            );

            if (res.data.success) {
                window.location.href = "https://trade-axis-dashboard.vercel.app";
            }

        } catch (error) {

            alert(error.response?.data?.message || "Signup failed");

        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <Link to="/" className="auth-close" aria-label="Close">
                    &times;
                </Link>

                <div className="auth-brand">ZERODHA</div>

                <h2>Create account</h2>

                <p className="auth-subtitle">
                    Start your investment journey
                </p>

                <form onSubmit={handleSignup}>

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />

                    <button type="submit">
                        Create account
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
};

export default Signup;