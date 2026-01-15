import React, { useState } from "react";
import './signup.css';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");     
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/register', {name, email, password})
        .then(result => console.log(result))
        navigate('/login')
        .catch(err => console.error(err));
    };

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit}>
                <h2>Create Account</h2>
                <label><strong>Username</strong></label>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                
                <br />
                <label><strong>Email</strong></label>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <br />
                <label><strong>Password</strong></label>
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <br />
                <button type="submit">Sign Up</button>
                <p>
                    Already have an account? <a href="/login">Login</a>
                </p>
            </form>
        </div>
    );
}

export default SignUp;
