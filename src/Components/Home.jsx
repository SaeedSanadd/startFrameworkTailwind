import React, { useEffect } from 'react';
import avatar from './imgs/avataaars.svg';

export default function Home() {
    useEffect(() => {
        document.title = "Home";
    }, []);

    return (
        <div className="bg-[#1abc9c] flex justify-center items-center text-white p-20">
            <div className="text-center">
                <img src={avatar} alt="" className="w-1/2 mb-3 mt-5 mx-auto" />
                <div className="pt-4">
                    <h2 className="uppercase mb-3 text-5xl font-extrabold">START FRAMEWORK</h2>
                </div>
                <div className="flex items-center justify-center mb-3">
                    <div className="bg-white h-1 w-20 mr-3"></div>
                    <i className="fa-solid fa-star"></i>
                    <div className="bg-white h-1 w-20 ml-3"></div>
                </div>
                <p>
                    Graphic Artist - Web Designer - Illustrator
                </p>
            </div>
        </div>
    );
}
