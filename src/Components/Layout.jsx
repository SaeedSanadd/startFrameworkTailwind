import React from 'react'
// import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
// import Footer from './Footer'

export default function Layout() {
    return <>
        <Navbar />
        <Outlet></Outlet>
        <Footer />
    </>
}
