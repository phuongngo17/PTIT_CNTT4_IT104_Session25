import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.scss";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(
            (item:any) => item.email === email && item.password === password
        );

        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user)); 
            navigate("/home");
        } else {
            alert("Sai email hoặc mật khẩu");
        }
    };

    return (
        <div>
            <form className="container" onSubmit={handleLogin}>
                <h1>Login account</h1>
                <div className="form-container">
                    <label>Your emal</label>
                    <br />
                    <input
                        type="text"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br />
                    <label>Password</label>
                    <br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">Login an account</button>
                <div className="form-section">
                    <p>
                        Don’t have an account? <Link to="/home">Register here</Link>
                    </p>
                </div>
            </form>
        </div>
    );
}
