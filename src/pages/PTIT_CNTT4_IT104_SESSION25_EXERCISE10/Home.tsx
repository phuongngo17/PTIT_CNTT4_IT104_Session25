import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type User = {
    email: string;
    password: string;
};

export default function Home() {
    const [user, setUser] = useState<User | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const current = localStorage.getItem("currentUser");
        if (current) {
            setUser(JSON.parse(current));
        } else {
            navigate("/");
        }
    }, [navigate]);

    if (!user) return <h2>Lỗi</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>Home page</h1>
            <h3>Xin chào: {user.email}</h3>
            <p>Email: {user.email}</p>
            <p>Password: {user.password}</p>
        </div>
    );
}
