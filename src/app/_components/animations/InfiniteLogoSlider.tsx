"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
    { src: "/images/thirumagal-decor.png", alt: "Thirumagal Decor & Events" },
    { src: "/images/nk-drop-taxi.png", alt: "NK Drop Taxi" },
    { src: "/images/grace.png", alt: "Grace Associates" },
    { src: "/images/egc-india.png", alt: "EGC India" },
    { src: "/images/ca-logo.png", alt: "CA" },
    { src: "/images/tamilan.png", alt: "Tamilan" },
    { src: "/images/revathi.svg", alt: "Revathi Institutions" },
];

// Duplicate logos for seamless looping
const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

const InfiniteLogoSlider = () => {
    return (
        <div className="overflow-hidden w-full py-5 relative">
            <div className="absolute top-0 bottom-0 left-0 w-[100px] z-10 bg-gradient-to-r from-white to-transparent"></div>
            <div className="absolute top-0 bottom-0 right-0 w-[100px] z-10 bg-gradient-to-l from-white to-transparent"></div>
            <motion.div
                className="flex w-max space-x-10"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ ease: "linear", duration: 60, repeat: Infinity }}
            >
                {duplicatedLogos.map((logo, index) => (
                    <Image
                        key={index}
                        src={logo.src}
                        alt={logo.alt}
                        width={120}
                        height={60}
                        className="w-[8rem] h-[4rem] object-contain"
                    />
                ))}
            </motion.div>
        </div>
    );
};

export default InfiniteLogoSlider;
