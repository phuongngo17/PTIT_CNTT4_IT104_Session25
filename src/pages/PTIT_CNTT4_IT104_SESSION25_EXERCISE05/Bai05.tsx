import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Notfound from './Notfound'

export default function Bai05() {
    const routers = createBrowserRouter([
        {
            path: "*",
            element:<Notfound></Notfound>
        }
    ])
    return (
        <div>
            <RouterProvider router={routers}></RouterProvider>
        </div>
    )
}
