import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Header'
import Home from './Home'
import Product from './Product'
import Detail from './Detail'

export default function Bai06() {
    return (
        <div>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home></Home>}></Route>
                    <Route path="/product" element={<Product></Product>}></Route>
                    <Route path="/detail" element={<Detail></Detail>}></Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}
