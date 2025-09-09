import React, { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'

export default function CustomLink() {
    const homeChecked = useLocation();
    const [clicked, setClick] = useState(false);
    if (clicked) {
        return homeChecked.pathname==="home-page" ? <Navigate to="/home-page"/>:<Navigate to="/notfound"/>
    }
    return (
        <div>
            <Link to="home-page" onClick={() => setClick(true)}>CustomLink</Link>
        </div>
    )
}
