'use client';
import React from 'react';
import ServiceCard from '../cards/ServiceCard';
import { motion } from 'framer-motion';

const ServiceSection = () => {
    const services = [
        {
            title: 'Cloud & DevOps',
            description: 'Resilient infrastructure and automated workflows for mission-critical applications.',
            imageSrc: '/images/Cloud_&_DevOps.svg',
            items: ['Multi-cloud Strategy', 'Kubernetes & Containerization', 'CI/CD Automation', 'Infrastructure as Code']
        },
        {
            title: 'Web & Mobile Development',
            description: 'Bespoke software solutions built with cutting-edge technologies and performance in mind.',
            imageSrc: '/images/Web_&_Mobile_Development.svg',
            items: ['React & Next.js', 'Scalable Microservices', 'Mobile App Development', 'High-Performance APIs']
        },
        {
            title: 'AI & Emerging Tech',
            description: 'Leverage machine learning and generative AI to automate complex business processes.',
            imageSrc: '/images/AI_&_Emerging_Tech.svg',
            items: ['Predictive Analytics', 'Natural Language Processing', 'Automation Architecture', 'Custom AI Models']
        },
        {
            title: 'Digital Marketing & SEO',
            description: 'Data-driven campaigns and organic growth strategies for measurable ROI.',
            imageSrc: '/images/Digital_Marketing_&_SEO.svg',
            items: ['SEO Optimization', 'Content Strategy', 'Analytics & Insights', 'Conversion Rate Optimization']
        },
        {
            title: 'Talent & Hiring Solutions',
            description: 'Access a global network of vetted professionals to scale your team instantly.',
            imageSrc: '/images/Talent_&_Hiring_Solutions.svg',
            items: ['Tech Talent Sourcing', 'Team Augmentation', 'Skill Assessment', 'Remote Workforce Management']
        },
        {
            title: 'Business Process & Automation',
            description: 'Streamline operations with intelligent automation and workflow optimization.',
            imageSrc: '/images/Business_Process_&_Automation.svg',
            items: ['Process Automation', 'Workflow Optimization', 'System Integration', 'Efficiency Analytics']
        },
    ];

    return (
        <section id="services" className='relative w-full py-24 bg-brand-light/50 flex flex-col items-center gap-24 lg:px-40 md:px-16 px-6 overflow-hidden'>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className='flex flex-col md:max-w-4xl w-full gap-8 z-10'
            >
                <p className='text-brand-green font-bold text-sm tracking-[0.2em] uppercase'>Precision in Every Line of Code</p>
                <h2 className="text-brand-blue font-black text-4xl md:text-6xl leading-tight">
                    Integrated Solutions for <br className="hidden md:block" />
                    <span className="text-brand-green italic">Modern Enterprises.</span>
                </h2>
                <div className="w-20 h-1.5 bg-brand-green rounded-full"></div>
            </motion.div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full z-10'>
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                        <ServiceCard {...service} />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default ServiceSection;