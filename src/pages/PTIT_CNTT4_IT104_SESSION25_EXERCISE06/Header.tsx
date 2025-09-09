import React from 'react'
import { NavLink } from 'react-router-dom'
import "./header.scss"
export default function Header() {
    return (
        <div>
            <nav>
                <NavLink to="/">
                    Home
                </NavLink>
                <NavLink to="/product">
                    Product
                </NavLink>
                <NavLink to="/detail">
                    Detail
                </NavLink>
            </nav>
        </div>
    )
}
