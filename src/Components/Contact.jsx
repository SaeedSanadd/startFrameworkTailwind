import React, { useEffect } from 'react'

export default function Contact() {

    useEffect(() => {
        document.title = "Contact";
    }, []);

    return (
        <div className="p-4">
            <div className="max-w-7xl mx-auto">

                {/* Title */}
                <div className="text-center">
                    <h2 className="uppercase text-5xl font-extrabold">
                        contact section
                    </h2>
                </div>

                {/* Star & lines */}
                <div className="flex items-center justify-center mb-4">
                    <div className="bg-[rgb(44,62,80)] h-1 w-20 mr-3"></div>
                    <i className="fa-solid fa-star"></i>
                    <div className="bg-[rgb(44,62,80)] h-1 w-20 ml-3"></div>
                </div>

                {/* Form */}
                <div className="py-12">
                    <div className="w-full md:w-1/2 mx-auto space-y-6">

                        {/* Username */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Saeed"
                                className="w-full border-b border-gray-400 focus:outline-none focus:border-black py-3"
                            />
                            <label className="absolute left-0 -top-5 text-gray-600 text-sm">
                                userName
                            </label>
                        </div>

                        {/* Age */}
                        <div className="relative">
                            <input
                                type="number"
                                placeholder="21"
                                className="w-full border-b border-gray-400 focus:outline-none focus:border-black py-3"
                            />
                            <label className="absolute left-0 -top-5 text-gray-600 text-sm">
                                userAge
                            </label>
                        </div>

                        {/* Email */}
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full border-b border-gray-400 focus:outline-none focus:border-black py-3"
                            />
                            <label className="absolute left-0 -top-5 text-gray-600 text-sm">
                                userEmail
                            </label>
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full border-b border-gray-400 focus:outline-none focus:border-black py-3"
                            />
                            <label className="absolute left-0 -top-5 text-gray-600 text-sm">
                                userPassword
                            </label>
                        </div>

                        {/* Button */}
                        <button
                            type="button"
                            className="
                                mt-4
                                bg-[#1abc9c] text-white
                                px-6 py-2 rounded
                                hover:bg-[#1abc9c]
                                active:bg-[#1abc9c]
                                focus:outline-none
                                active:shadow-inner
                                transition
                            "
                        >
                            Send Message
                        </button>

                    </div>
                </div>

            </div>
        </div>
    )
}
