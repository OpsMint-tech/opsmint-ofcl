'use client';

import React from 'react';

interface LoaderProps {
    size?: 'small' | 'medium' | 'large';
}

const Loader: React.FC<LoaderProps> = ({ size = 'medium' }) => {
    const sizeClasses = {
        small: 'w-5 h-5',
        medium: 'w-8 h-8',
        large: 'w-12 h-12'
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center min-h-screen w-screen bg-white/10 backdrop-blur-[12px] z-[9999]">
            <div className="flex flex-col items-center justify-center gap-2.5">
                <div className={`animate-spin ${sizeClasses[size]}`}>
                    <svg
                        className="w-full h-full text-teal-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                </div>
                <span className="text-teal-600 font-medium">Loading...</span>
            </div>
        </div>
    );
};

export default Loader; 