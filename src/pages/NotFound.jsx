import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div
            className="bg-gray-100 flex items-center justify-center px-4"
            style={{ minHeight: "calc(100vh - 72px)" }}
        >
            <div className="text-center bg-white shadow-lg rounded-2xl p-10 max-w-md w-full">
                <h1 className="text-7xl font-extrabold text-blue-600 mb-4">
                    404
                </h1>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    Page Not Found
                </h2>
                <p className="text-gray-500 mb-6">
                    The page you are looking for doesn’t exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Go Back Home
                </Link>

            </div>
        </div>
    );
};

export default NotFound;