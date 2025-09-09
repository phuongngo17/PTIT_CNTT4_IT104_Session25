import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './HomePage'
import NotFound from './NotFound'
import CustomLink from './CustomLink'

export default function Bai07() {
    return (
        <div>
            <BrowserRouter>
                <CustomLink/>
                    <Routes>
                        <Route path="/home-page" element={<HomePage />} />
                        <Route path="/notfound" element={<NotFound />} />
                    </Routes>
            </BrowserRouter>
        </div>
    )
}
