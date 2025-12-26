import React, { useEffect } from "react";
import port1 from './imgs/poert1.png';
import port2 from './imgs/port2.png';
import port3 from './imgs/port3.png';

export default function Portfolio() {
    useEffect(() => {
        document.title = "Portfolio";
    }, []);

    return (
        <div className="bg-white text-[#2c3e50] p-20">
            <div className="container mx-auto">
                <div className="text-center">
                    <h2 className="uppercase text-5xl font-extrabold mb-4">portfolio component</h2>
                </div>

                <div className="flex items-center justify-center mb-8">
                    <div className="bg-[#2c3e50] h-1 w-20 mr-3"></div>
                    <i className="fa-solid fa-star"></i>
                    <div className="bg-[#2c3e50] h-1 w-20 ml-3"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[port1, port2, port3, port1, port2, port3].map((img, index) => (
                        <div key={index} className="relative rounded-lg overflow-hidden group cursor-pointer">
                            <img src={img} alt="" className="w-full" />
                            <div className="absolute inset-0 flex justify-center items-center bg-[#1abc9ce6] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <i className="text-white fa-solid fa-plus text-6xl"></i>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
