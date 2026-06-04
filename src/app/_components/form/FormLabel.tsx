import React from "react";

interface FormLabelProps {
    htmlFor: string;
    children: React.ReactNode;
    required?: boolean;
}

const FormLabel: React.FC<FormLabelProps> = ({ htmlFor, children, required }) => {
    return (
        <label
            htmlFor={htmlFor}
            className="text-[#364153] text-[1rem] font-medium leading-[1.25rem] tracking-[-0.03125rem]"
        >
            {children} {required && <span className="text-error-600">*</span>}
        </label>
    );
};

export default FormLabel;
