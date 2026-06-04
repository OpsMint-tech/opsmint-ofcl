'use client';
import React from 'react';
import FeatureCard from '../cards/FeatureCard';
import Shape from '../shape/Shape';
import { motion } from 'framer-motion';

const FeaturesSection = () => {
    const featureData = [
        {
            title: "Strategic Partnership",
            description: "We align our tech expertise with your business goals for long-term sustainable growth.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            )
        },
        {
            title: "Global Talent Network",
            description: "Access a curated pipeline of elite engineers and tech specialists globally.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            )
        },
        {
            title: "Agile Innovation",
            description: "Fast-track your roadmap with rapid prototyping and iterative development.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
            )
        },
        {
            title: "Enterprise Security",
            description: "Military-grade encryption and security protocols for ultimate data protection.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            )
        }
    ];

    return (
        <>
            <Shape prime="bg-brand-light" second="bg-brand-blue" isTriangle />
            <section className="bg-brand-blue py-32 relative overflow-hidden -mt-1 -mb-1">
                <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 flex flex-col items-center gap-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center text-center gap-6 max-w-4xl z-10"
                    >
                        <span className="text-brand-green font-bold text-sm tracking-[0.3em] uppercase">Built for Scale</span>
                        <h2 className="text-white font-black text-4xl md:text-6xl leading-tight">
                            Elevating Enterprise Tech <br className="hidden md:block" /> with Unmatched <span className="text-brand-green italic">Precision.</span>
                        </h2>
                        <div className="w-24 h-1.5 bg-brand-green rounded-full"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full z-10">
                        {featureData.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <FeatureCard
                                    icon={feature.icon}
                                    title={feature.title}
                                    description={feature.description}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <Shape prime="bg-brand-blue" second="bg-white" isTriangle />
        </>
    );
};

export default FeaturesSection;