import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="text-center">
                <h1 className="text-[#4c5663] text-[100px] font-extrabold mb-4">404</h1>
                <h3 className="mb-6 text-lg">Sorry, we couldn't find this page.</h3>
                <Link
                    to="/"
                    className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 text-lg w-full rounded"
                >
                    Home Page
                </Link>
            </div>
        </div>
    );
}
