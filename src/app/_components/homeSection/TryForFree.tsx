'use client';

import React from "react";
import Matrix from "../matrix/Matrix";
import { usePathname } from "next/navigation";
import Button from "../button/Button";
import { motion } from 'framer-motion';

const TryForFree: React.FC = () => {
    const pathname = usePathname();

    return (
        !pathname.startsWith("/chat") && pathname !== "/framework" && pathname !== "/users" ? (
            <section className="pt-32 pb-20 w-full bg-brand-blue rounded-tr-[5rem] rounded-tl-[5rem] -mt-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <Matrix isGrid backgroundColor="bg-transparent" borderColor="border-white" lineColor="bg-brand-green" />
                </div>

                <div className="relative max-w-[1440px] mx-auto text-white px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-16 z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-start gap-8 max-w-2xl w-full"
                    >
                        <h2 className="text-white font-black text-4xl md:text-6xl leading-tight">
                            Elevate Your Engineering <br />
                            <span className="text-brand-green italic">Standards Today.</span>
                        </h2>

                        <p className="text-gray-300 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
                            Ready to transform your digital infrastructure? Let&apos;s discuss your next breakthrough project.
                        </p>

                        <div className="z-10">
                            <Button
                                text="Book a Consultation"
                                variant="primary"
                                onClick={() => window.open('https://www.linkedin.com/company/opsmint-technologies/', '_blank')}
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative hidden lg:block"
                    >
                        <div className="w-64 h-64 rounded-full border-4 border-brand-green/20 animate-pulse flex items-center justify-center">
                            <div className="w-48 h-48 rounded-full border-4 border-brand-green/40 flex items-center justify-center">
                                <div className="w-32 h-32 rounded-full bg-brand-green shadow-[0_0_50px_#10B981] flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        ) : null
    );
};

export default TryForFree;
