import Image from "next/image";
import { FC } from "react";

type ServiceCardProps = {
    imageSrc: string;
    title: string;
    description: string;
    items: string[];
};

const ServiceCard: FC<ServiceCardProps> = ({ imageSrc, title, description, items }) => {
    return (
        <div className="flex flex-col items-start gap-8 p-10 h-full rounded-[2.5rem] bg-white border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-brand-green/5 hover:-translate-y-3 group">
            <div className="relative w-24 h-24 rounded-3xl bg-brand-light flex items-center justify-center p-5 group-hover:bg-brand-green/10 transition-colors duration-500">
                <Image
                    src={imageSrc}
                    alt={title}
                    width={80}
                    height={80}
                    className="object-contain group-hover:scale-110 transition-transform duration-500"
                />
            </div>
            <div className="flex flex-col items-start gap-5 w-full">
                <h3 className="text-brand-blue font-black text-2xl leading-tight group-hover:text-brand-green transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-gray-500 text-base font-medium leading-relaxed">
                    {description}
                </p>
                <div className="flex flex-col gap-3 w-full pt-4 border-t border-gray-50">
                    {items.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 group/item">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-green group-hover/item:scale-150 transition-transform" />
                            <span className="text-gray-600 font-bold text-sm tracking-wide">{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;