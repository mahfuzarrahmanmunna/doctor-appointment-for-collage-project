import React from "react";

const Loading = () => {
    return (
        <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
            {/* Spinner */}
            <div className="w-16 h-16 border-4 border-green-500 border-dashed rounded-full animate-spin mb-4"></div>
            {/* Text */}
            <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
        </div>
    );
};

export default Loading;
