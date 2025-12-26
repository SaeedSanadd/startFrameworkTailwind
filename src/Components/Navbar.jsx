import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="bg-[#2c3e50] text-white font-bold py-4">
            <div className="container mx-auto flex flex-wrap items-center justify-between">
                {/* Brand */}
                <NavLink to={'/'} className="text-white uppercase text-2xl font-extrabold">
                    Start Framework
                </NavLink>

                {/* Hamburger button */}
                <button
                    className="lg:hidden text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {isOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>

                {/* Links */}
                <div
                    className={`w-full lg:w-auto lg:flex lg:items-center lg:space-x-6 ${isOpen ? 'block' : 'hidden'
                        }`}
                >
                    <ul className="flex flex-col lg:flex-row lg:space-x-6 text-white">
                        <li>
                            <NavLink
                                className="block py-2 text-white hover:text-gray-200"
                                to={'/about'}
                                onClick={() => setIsOpen(false)}
                            >
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                className="block py-2 text-white hover:text-gray-200"
                                to={'/portfolio'}
                                onClick={() => setIsOpen(false)}
                            >
                                Portfolio
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                className="block py-2 text-white hover:text-gray-200"
                                to={'/contact'}
                                onClick={() => setIsOpen(false)}
                            >
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
