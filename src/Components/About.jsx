import React, { useEffect } from 'react'

export default function About() {
    useEffect(() => {
        document.title = "About";
    }, []);

    return (
        <div className="bg-[#1abc9c] text-white p-12">
            <div className="max-w-7xl mx-auto p-12">

                {/* Title */}
                <div className="text-center pt-12">
                    <h2 className="uppercase mb-3 text-5xl font-extrabold">
                        about component
                    </h2>
                </div>

                {/* Star & lines */}
                <div className="flex items-center justify-center mb-4">
                    <div className="bg-white h-1 w-20 mr-3"></div>
                    <i className="fa-solid fa-star"></i>
                    <div className="bg-white h-1 w-20 ml-3"></div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-12 pt-1">

                    <div className="md:pl-12">
                        <p>
                            Freelancer is a free bootstrap theme created by Route.
                            The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS
                            stylesheets for easy customization.
                        </p>
                    </div>

                    <div className="pr-5">
                        <p>
                            Freelancer is a free bootstrap theme created by Route.
                            The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS
                            stylesheets for easy customization.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}
