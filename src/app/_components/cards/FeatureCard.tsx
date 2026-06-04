import React from "react";

interface FeatureCardProps {
    icon?: React.ReactNode;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
    return (
        <div className="flex flex-col items-start gap-8 p-10 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl transition-all duration-500 hover:bg-white/10 hover:border-brand-green/40 hover:-translate-y-2 group h-full">
            {/* Icon */}
            <div className="text-brand-green w-14 h-14 flex items-center justify-center rounded-2xl bg-brand-green/10 group-hover:scale-110 transition-transform duration-500">
                {icon}
            </div>

            <div className="flex flex-col items-start gap-4 w-full">
                {/* Title */}
                <h3 className="text-white text-2xl font-black tracking-tight group-hover:text-brand-green transition-colors duration-300">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-base font-medium leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default FeatureCard;
