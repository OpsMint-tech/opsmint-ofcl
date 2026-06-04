'use client';
import React from "react";
import ParticleBackground from "../animations/ParticleBackground";
import InfiniteLogoSlider from "../animations/InfiniteLogoSlider";
import { motion } from 'framer-motion';

const HeroSection = () => {
    const scrollToServices = () => {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white pt-24 pb-16">
            <ParticleBackground />
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-10 px-6 max-w-6xl z-10 flex-1 justify-center"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-brand-green/5 border border-brand-green/10 backdrop-blur-sm shadow-sm"
                >
                    <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.2em]">
                        Engineering the Future of Enterprise
                    </span>
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-black text-brand-blue leading-[1.05] tracking-tight">
                    Scale with <span className="text-brand-green italic">Precision</span> <br className="hidden md:block" />
                    & Intelligence.
                </h1>

                <p className="text-gray-500 text-lg md:text-2xl font-medium max-w-3xl leading-relaxed">
                    OpsMint TECH provides premium digital infrastructure, <br className="hidden md:block" />
                    AI-driven automation, and bespoke software solutions.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-5 mt-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={scrollToServices}
                        className="px-10 py-5 bg-brand-blue text-white font-bold rounded-2xl transition shadow-2xl shadow-brand-blue/20 text-lg"
                    >
                        Explore Solutions
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 border-2 border-brand-blue/10 text-brand-blue font-bold rounded-2xl transition hover:bg-gray-50 text-lg"
                    >
                        View Methodology
                    </motion.button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="w-full flex flex-col items-center justify-center gap-8 mt-20 z-10"
            >
                <div className="w-full bg-brand-light/30 backdrop-blur-sm border-t border-b border-gray-100 py-8">
                    <div className="max-w-[1440px] mx-auto px-6">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.3em] mb-8 text-center">Global Partners & Clients</p>
                        <InfiniteLogoSlider />
                    </div>
                </div>
            </motion.div>

            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none" className="absolute left-10 bottom-32 opacity-20 hidden md:block">
                <path d="M30 15C20 15 15 10 15 0C15 10 10 15 0 15C10 15 15 20 15 30C15 20 20 15 30 15Z" fill="#10B981" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 58 58" fill="none" className="absolute right-10 top-40 opacity-20 hidden md:block">
                <path d="M29 0C29 19 38 29 58 29C38 29 29 38 29 58C29 38 19 29 0 29C19 29 29 19 29 0Z" fill="#0F172A" />
            </svg>
        </section>
    );
};

export default HeroSection;