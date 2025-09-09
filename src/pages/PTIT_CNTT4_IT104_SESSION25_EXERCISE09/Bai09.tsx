import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from '../PTIT_CNTT4_IT104_SESSION25_EXERCISE03/Login'
import Register from '../PTIT_CNTT4_IT104_SESSION25_EXERCISE04/Register'

export default function Bai09() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/form" element={<Login />} />
                    <Route path="/register-form" element={<Register />} />
                </Routes>

            </BrowserRouter>
        </div>
    )
}
