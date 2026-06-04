'use client'
import { useTransform, motion, MotionValue } from 'framer-motion';
import { useRef, FC } from 'react';
interface ProcessCardProps {
    index: number;
    title: string;
    description: string;
    progress: MotionValue<number>;
    range: number[];
    targetScale: number;
}
const ProcessCard: FC<ProcessCardProps> = ({ index, title, description, progress, range, targetScale }) => {
    const container = useRef(null);
    const scale = useTransform(progress, range, [1, targetScale]);
    const rotation = index % 2 === 0 ? '2deg' : '-2deg';
    return (
        <>
            <div ref={container} className={`flex items-center justify-center sticky top-[25%] transform ${index % 2 === 0 ? 'rotate-[-3deg]' : 'rotate-[3deg]'}`}>
                <motion.div
                    style={{ scale, top: `calc(-5vh + ${index * 25}px)`, transform: `rotate(${rotation})` }}
                    className={`flex flex-col items-start gap-6 p-10 relative
                           border border-gray-100 bg-white shadow-2xl shadow-brand-blue/5 rounded-[2rem] w-full max-w-md`}
                >
                    <span className="text-brand-green text-3xl font-black tracking-tight leading-none bg-brand-light px-4 py-2 rounded-xl">
                        {String(index).padStart(2, '0')}
                    </span>
                    <h2 className="text-brand-blue font-[Satoshi] text-3xl font-bold tracking-tight leading-tight self-stretch">
                        {title}
                    </h2>
                    <p className="text-gray-600 text-xl font-medium tracking-tight leading-relaxed self-stretch">
                        {description}
                    </p>
                </motion.div>

            </div>
        </>
    )
}
export default ProcessCard;