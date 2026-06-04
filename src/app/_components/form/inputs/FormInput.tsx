import React from 'react';
import FormLabel from '../FormLabel';

type FormInputProps = {
    id: string;
    type: 'text' | 'email';
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: string;
    required?: boolean;
};

export default function FormInput({
    id,
    type,
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    error,
    required = false
}: FormInputProps) {
    return (
        <div className="flex flex-col gap-2">
            <FormLabel htmlFor={id} required={required}>
                {label}
            </FormLabel>

            <input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className={`flex w-full p-[0.875rem] px-4 items-center gap-[0.375rem] rounded-lg border 
                    ${error ? 'border-red-600 focus:ring-red-600' : 'border-gray-300 focus:ring-teal-500'} 
                    bg-white focus:ring-2 focus:outline-none
                    ${error ? 'focus:border-red-600' : 'focus:border-teal-500'}
                    transition-colors duration-200`}
            />
            {error && (
                <span className="text-sm text-red-600">{error}</span>
            )}
        </div>
    );
} 