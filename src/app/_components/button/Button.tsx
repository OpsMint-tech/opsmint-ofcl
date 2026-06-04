'use client';
import React from 'react';
import { motion } from 'framer-motion';

type ButtonProps = {
    text: string;
    variant?: 'default' | 'primary' | 'secondary' | 'outline';
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

const Button: React.FC<ButtonProps> = ({ text, variant = 'primary', loading = false, disabled = false, onClick }) => {
    const baseClasses = "relative flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variantClasses = {
        default: 'px-6 py-3 bg-brand-blue text-white shadow-xl shadow-brand-blue/10 hover:bg-brand-blue/90',
        primary: 'px-6 py-3 bg-brand-green text-brand-blue shadow-xl shadow-brand-green/10 hover:bg-brand-green/90',
        secondary: 'px-6 py-3 bg-white text-brand-blue border border-gray-100 hover:bg-gray-50',
        outline: 'px-6 py-3 border-2 border-brand-blue text-brand-blue hover:bg-brand-blue/5',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`${baseClasses} ${variantClasses[variant]}`}
            disabled={loading || disabled}
        >
            {loading ? (
                <svg
                    className="animate-spin h-5 w-5 text-current"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8v-8H4z"></path>
                </svg>
            ) : null}
            <span>{text}</span>
        </motion.button>
    );
};

export default Button;
