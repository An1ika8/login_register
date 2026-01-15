import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/login', { email, password })
            .then(response => {
                console.log(response.data);
                if (response.data.success) {
                    navigate('/main'); // Redirect to main page
                } else {
                    alert(response.data.message); // Show error message
                }
            })
            .catch(err => {
                console.error(err);
                alert("An error occurred. Please try again later.");
            });
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Login</h2>
                <label><strong>Email</strong></label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <label><strong>Password</strong></label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
                <p>
                    Don’t have an account? <a href="/">Sign Up</a>
                </p>
            </form>
        </div>
    );
}

export default Login;
