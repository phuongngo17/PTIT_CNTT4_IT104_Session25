import React, { useState } from 'react'
import "./register.scss"
import { Link, useNavigate } from 'react-router-dom'
export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const navigate = useNavigate();
    const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email || !password || !confirm) {
            alert("không được để trống");
            return;
        }
        if (password !== confirm) {
            alert("mật khẩu không đúng");
            return;
        }
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const exists = users.find((item: any) => item.email === email);
        if (exists) {
            alert("Email đã tồn tại");
            return;
        }
        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("đăng ký thành công");
        navigate("/");
    }
    return (
        <div className='form-box'>
            <form action="" className='container' onSubmit={handleRegister}>
                <h1>Create account</h1>
                <div className='form-container'>
                    <label htmlFor="">Your name</label><br />
                    <input type="text" placeholder="name@company.com" value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
                    <label htmlFor="">Password</label><br />
                    <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    <label htmlFor="">Confirm password</label><br />
                    <input type="confirm_password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} />
                </div>
                <button type='submit'>Create an account</button>
                <div className='form-section'>
                    <p>Already have an account?<Link to="/form">Login here</Link> </p>
                </div>
            </form>

        </div>
    )
}
