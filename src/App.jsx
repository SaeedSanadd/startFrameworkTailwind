import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './App.css'
import Layout from './Components/Layout'
import Home from './Components/Home'
import Portfolio from './Components/Portfolio'
import Contact from './Components/Contact'
import About from './Components/About'
import NotFound from './Components/NotFound'

const routers = createBrowserRouter(
  [
    {
      path: '/', element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'portfolio', element: <Portfolio /> },
        { path: 'contact', element: <Contact /> },
        { path: '*', element: <NotFound /> },
      ]
    },
  ],
);

function App() {
  return <RouterProvider router={routers} />
}

export default App
