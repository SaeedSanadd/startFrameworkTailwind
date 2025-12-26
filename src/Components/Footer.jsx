import React from 'react'

export default function Footer() {
    return (
        <>
            {/* Upper Footer */}
            <div className="bg-[#2c3e50] p-12">
                <div>
                    <div className="flex flex-col md:flex-row m-4">

                        {/* Card 1 */}
                        <div className="flex-1 text-white text-center">
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Location</h3>
                                <p>2215 John Daniel Drive</p>
                                <p>Clark, MO 65243</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="flex-1 text-white text-center my-6 md:my-0">
                            <div>
                                <h3 className="text-xl font-semibold mb-3">
                                    AROUND THE WEB
                                </h3>
                                <div className="flex justify-center gap-2">
                                    <i className="fa-brands fa-facebook"></i>
                                    <i className="fa-brands fa-twitter"></i>
                                    <i className="fa-brands fa-linkedin-in"></i>
                                    <i className="fa-solid fa-globe"></i>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="flex-1 text-white text-center">
                            <div>
                                <h3 className="text-xl font-semibold mb-2">
                                    ABOUT FREELANCER
                                </h3>
                                <p>
                                    Freelance is a free to use, licensed Bootstrap theme created by Route
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Down Footer */}
            <div className="bg-[#1a252f] p-3">
                <p className="text-center text-[#f0f8ff] pt-2">
                    Copyright © Your Website 2021
                </p>
            </div>
        </>
    )
}
