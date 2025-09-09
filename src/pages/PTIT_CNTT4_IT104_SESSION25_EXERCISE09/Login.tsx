import React, { useState } from 'react'
import "./login.scss"
import { Link } from 'react-router-dom';
export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(
            (item: any) => item.email === email && item.password === password
        );
        if (user) {
            alert("đăng nhập thành công")
        } else {
            alert("sai email hoặc mật khẩu");
        }
    }
    return (
        <div className='form-box'>
            <form action="" className='container' onSubmit={handleLogin}>
                <h1>Login account</h1>
                <div className='form-container'>
                    <label htmlFor="">Your name</label><br />
                    <input type="text" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} /><br />
                    <label htmlFor="">Password</label><br />
                    <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                </div>
                <button type='submit'>Login an account</button>
                <div className='form-section'>
                    <p>Already have an account?<Link to="/register-form">Register here</Link> </p>
                </div>
            </form>

        </div>
    )
}
