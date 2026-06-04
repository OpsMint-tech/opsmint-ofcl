'use client';
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CursorFollower: React.FC = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 150 };
    const shadowX = useSpring(cursorX, springConfig);
    const shadowY = useSpring(cursorY, springConfig);

    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('button, a, .group')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {/* Main Green Glow Shadow */}
            <motion.div
                className="absolute w-64 h-64 bg-brand-green/10 rounded-full blur-[100px]"
                style={{
                    x: shadowX,
                    y: shadowY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />

            {/* Small Sharp Point */}
            <motion.div
                className="absolute w-4 h-4 border-2 border-brand-green/30 rounded-full"
                animate={{
                    scale: isHovering ? 2.5 : 1,
                    opacity: isHovering ? 0.8 : 0.4,
                    borderColor: isHovering ? 'rgba(16, 185, 129, 0.6)' : 'rgba(16, 185, 129, 0.3)',
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />
        </div>
    );
};

export default CursorFollower;
