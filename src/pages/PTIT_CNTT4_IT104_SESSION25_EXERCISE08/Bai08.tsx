import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ListUser from './ListUser'
import UserDetail from './UserDetail'

export default function Bai08() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<ListUser />} />
                    <Route path="/user/:id" element={<UserDetail />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}
