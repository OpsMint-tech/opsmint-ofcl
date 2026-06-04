'use client';

import React from 'react';

type ShapeProps = {
    prime: string;
    second: string;
    isTriangle?: boolean;
    isCircle?: boolean;
};

const Shape: React.FC<ShapeProps> = ({ prime, second, isTriangle, isCircle }) => {
    return (
        <div className="relative w-full overflow-hidden">
            {isTriangle && (
                <div className="h-28 relative">
                    <div
                        className={`absolute w-full h-full ${prime}`}
                        style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 50%, 0% 100%)' }}
                    ></div>
                    <div
                        className={`absolute w-full h-full ${second}`}
                        style={{ clipPath: 'polygon(0% 100%, 100% 0%, 100% 100%)' }}
                    ></div>
                </div>
            )}

            {/* {isCircle && (
                <div className="h-40 relative bg-gray-300">
                    <div
                        className={`absolute w-full ${prime}`}
                        style={{
                            height: '300%',
                            borderRadius: '100% 100% 0 0',
                            top: '50%',
                        }}
                    ></div>
                </div>
            )} */}

            {isCircle && (
                <div className={`h-48 relative overflow-hidden ${second}`}>
                    <div
                        className={`absolute w-[120%] left-[-10%] ${prime}`}
                        style={{
                            height: '100%',
                            clipPath: 'ellipse(50% 100% at 50% 100%)',
                            top: '1px',
                        }}
                    ></div>
                </div>
            )}
        </div>
    );
};

export default Shape;
