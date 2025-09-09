import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Contact from './Contact'
import Home from './Home';

export default function Bai1() {
  const routers = createBrowserRouter([
    {
      path: "/contact",
      element: <Contact></Contact>
    },
    {
      path: "/",
      element: <Home></Home>
    }
  ]);
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
