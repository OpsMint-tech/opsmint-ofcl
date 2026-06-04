"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = ["build", "grow"];

const SlidingText = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block overflow-hidden align-middle h-[1.2em] w-[4ch] text-left">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%" }} 
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute left-0 right-0 lg:bottom-[0.7rem] md:bottom-2 bottom-1 font-black  text-teal-500"
          style={{ whiteSpace: "nowrap", display: "inline-block", textAlign: "left" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export default SlidingText;
