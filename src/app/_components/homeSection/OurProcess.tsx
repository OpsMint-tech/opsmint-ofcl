'use client'
import React, { useRef } from 'react'
import ProcessCard from '../cards/ProcessCard'
import { useScroll } from 'framer-motion';

export const projects = [
    {
        index: 1,
        title: "Strategic Discovery",
        description: "Deep dive into your business ecosystem to identify core tech challenges."
    },
    {
        index: 2,
        title: "Architecture Design",
        description: "Blueprinting high-performance, secure, and infinitely scalable systems."
    },
    {
        index: 3,
        title: "Agile Development",
        description: "Rapid, high-quality development cycles with continuous stakeholder feedback."
    },
    {
        index: 4,
        title: "Quality Assurance",
        description: "Multi-layered testing for performance, security, and enterprise reliability."
    },
    {
        index: 5,
        title: "Seamless Integration",
        description: "Zero-friction deployment into your production environment."
    },
    {
        index: 6,
        title: "Post-Launch Growth",
        description: "Continuous optimization and AI-driven enhancements for long-term ROI."
    }
];

function OurProcess() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    })

    return (
        <div>
            <div className='w-full flex items-center justify-center md:py-[11.25rem] py-[8rem] px-6 bg-white'>
                <div className='max-w-[62.5rem] w-full flex flex-wrap md:flex-nowrap gap-[2rem] lg:gap-[4rem]'>
                    <div className='md:w-1/2 w-full flex flex-col gap-[1.5rem] md:sticky top-40 h-fit'>
                        <p className='text-[1.25rem] font-[700] text-brand-green uppercase tracking-widest'>Our Methodology</p>
                        <h1 className="text-brand-blue font-[900] leading-tight text-4xl md:text-[3.5rem] font-[Satoshi]">
                            Engineered for <br /><span className="text-brand-green italic">Excellence.</span>
                        </h1>
                        <p className="text-gray-600 text-lg md:text-xl font-medium leading-relaxed">
                            Our systematic approach ensures that every solution we deliver is not just a piece of software, but a strategic asset for your business.
                        </p>
                    </div>

                    <div className='w-full md:w-1/2'>
                        <div ref={container} className='relative flex flex-col items-center mt-20'>
                            {
                                projects.map((project, i) => {
                                    const targetScale = 1 - ((projects.length - i) * 0.05);
                                    return <ProcessCard
                                        key={`p_${i}`}
                                        {...project}
                                        progress={scrollYProgress}
                                        range={[i * .25, 1]}
                                        targetScale={targetScale}
                                    />
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurProcess