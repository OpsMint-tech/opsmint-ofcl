import React from "react";

type MatrixProps = {
    isGrid?: boolean;
    isLine?: boolean;
    showLine?: boolean;
    borderColor?: string; // Border color as a prop
    backgroundColor?: string; // Background color as a prop
    lineColor?: string; // Dynamic color for the moving line
    lineHeight?: string; // Dynamic height for isLine
    lineWidth?: string;
    maskfade?: string
};

const Matrix: React.FC<MatrixProps> = ({ isGrid, isLine, showLine = true, borderColor = "border-gray-200", backgroundColor = "bg-transparent", lineColor = "bg-brand-green",
    lineHeight = "10cm",
    lineWidth = "2px",
    maskfade = "mask-fade" }) => {
    return (
        <>
            <div className={`relative flex items-center justify-center max-w-full max-h-full ${backgroundColor}`}>
                {/* Conditional Rendering for Grid */}
                {isGrid && (
                    <div className="grid grid-cols-6 grid-rows-6 gap-0 relative overflow-hidden mask-fade">
                        {[...Array(36)].map((_, index) => (
                            <div
                                key={index}
                                className={`h-[2cm] w-[2cm] border bg-transparent ${borderColor}`}
                            />
                        ))}
                        {showLine && (<div className={`absolute left-[33%] -translate-x-1/2 ${lineColor} rounded-full w-[2px] h-[1cm] animate-move-matrix mask-fade-line`} />)}

                    </div>
                )}
            </div>

            {/* Separate Parent div for isLine */}
            {isLine && (
                <div className={`relative flex justify-center items-center ${maskfade} ${backgroundColor}`} style={{
                    height: lineHeight,
                    width: lineWidth,
                    "--line-move-height": lineHeight as string
                } as React.CSSProperties}>
                    <div className="relative w-full h-full bg-custom-gradient">
                        {showLine && (<div className={`absolute left-0 w-[1.5px] h-[1cm] ${lineColor} animate-move-line mask-fade-line`} />)}
                    </div>
                </div>
            )}
        </>
    );
};

export default Matrix;
