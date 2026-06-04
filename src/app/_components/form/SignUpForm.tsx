'use client'

import React, { useEffect, useState, useCallback } from 'react'
import Button from '../button/Button'
import FormLabel from './FormLabel'
import { fetchInitData, handleCreateOtp } from '@/services/heroSectionApi';
import { validateField, validationRules, debounce } from '@/services/validation';
import FormInput from './inputs/FormInput';

type InterestData = {
    options: string[];
};

interface SignUpFormProps {
    onOtpRequest: (email: string, fullName: string, selectedInterest: string) => void;
    initialValues?: {
        email?: string;
        fullName?: string;
        selectedInterest?: string;
    };
}

type ValidationErrors = {
    email: string;
    fullName: string;
};

// interface ApiError {
//     response?: {
//         data?: {
//             msg?: string;
//         };
//     };
//     message?: string;
// }

export default function SignUpForm({ onOtpRequest, initialValues = {} }: SignUpFormProps) {
    const [interest, setInterest] = useState<InterestData>({ options: [] });
    const [fullName, setFullName] = useState(initialValues.fullName || '');
    const [email, setEmail] = useState(initialValues.email || '');
    const [selectedInterest, setSelectedInterest] = useState(initialValues.selectedInterest || '');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<ValidationErrors>({ email: '', fullName: '' });
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchInitData();
            if (data?.data?.interest) {
                setInterest({ options: data.data.interest });
            }
        };
        fetchData();
    }, []);

    const validateForm = useCallback((fieldName?: string) => {
        const validations: { [key: string]: { isValid: boolean; error: string } } = {};

        if (!fieldName || fieldName === 'email') {
            validations.email = validateField('Email', email, validationRules.email);
        }

        if (!fieldName || fieldName === 'fullName') {
            validations.fullName = validateField('Full Name', fullName, validationRules.fullName);
        }

        if (fieldName) {
            setErrors(prev => ({
                ...prev,
                [fieldName]: touched[fieldName] ? validations[fieldName]?.error || '' : ''
            }));
            return validations[fieldName]?.isValid || false;
        }

        setErrors({
            email: touched.email ? validations.email?.error || '' : '',
            fullName: touched.fullName ? validations.fullName?.error || '' : ''
        });

        return Object.values(validations).every(v => v.isValid);
    }, [email, fullName, touched]);

    // Debounced validation
    const debouncedValidate = useCallback(
        (fieldName: string) => {
            const debouncedFn = debounce(() => validateForm(fieldName), 300);
            debouncedFn();
        },
        [validateForm]
    );

    const handleInputChange = (fieldName: string, value: string) => {
        if (fieldName === 'fullName') {
            setFullName(value);
        } else if (fieldName === 'email') {
            setEmail(value);
        }

        if (!touched[fieldName]) {
            setTouched(prev => ({ ...prev, [fieldName]: true }));
        }

        debouncedValidate(fieldName);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Set all fields as touched
        setTouched({ email: true, fullName: true });

        // Check all required fields
        const isFormValid = validateForm();
        const missingFields = [];

        if (!email) missingFields.push('Email');
        if (!fullName) missingFields.push('Full Name');
        if (!selectedInterest) missingFields.push('Interest');

        if (!isFormValid || !selectedInterest) {
            alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
            return;
        }

        setLoading(true);
        try {
            const response = await handleCreateOtp({ 
                email, 
                first_name: fullName, 
                interest: selectedInterest 
            });

            console.log('Full Response:', response); // Debug log

            // If response is null, show generic error
            if (!response) {
                alert("Failed to send OTP. Please try again.");
                return;
            }

            // Check for validation exception
            if (response.status === "validationException") {
                alert(response.msg);
                return;
            }

            // Check for success
            if (response.status === "success") {
                alert('OTP has been sent successfully!');
                onOtpRequest(email, fullName, selectedInterest);
                return;
            }
            // If we get here, it's an unknown error
            alert(response.msg || "An unexpected error occurred. Please try again.");

        } catch (error: unknown) {
            console.error('Error details:', error);
            if (error instanceof Error) {
                alert(error.message);
            } else {
                alert("An error occurred. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="w-full space-y-4" onSubmit={handleSubmit}>
            <FormInput
                id="fullName"
                type="text"
                label="Full Name"
                placeholder="eg., John Doe"
                value={fullName}
                onChange={(value) => handleInputChange('fullName', value)}
                onBlur={() => {
                    setTouched(prev => ({ ...prev, fullName: true }));
                    validateForm('fullName');
                }}
                error={errors.fullName}
                required
            />

            <FormInput
                id="email"
                type="email"
                label="Email Address"
                placeholder="eg., johndoe@mail.com"
                value={email}
                onChange={(value) => handleInputChange('email', value)}
                onBlur={() => {
                    setTouched(prev => ({ ...prev, email: true }));
                    validateForm('email');
                }}
                error={errors.email}
                required
            />

            <div className="flex flex-col gap-2">
                <FormLabel htmlFor="interest" required>
                    Interest
                </FormLabel>
                <select className="flex w-full p-[0.875rem] px-4 items-center gap-[0.375rem] rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-teal-500 focus:outline-none" value={selectedInterest}
                    onChange={(e) => setSelectedInterest(e.target.value)}>
                    <option value="" disabled>Select your interest</option>
                    {interest.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            </div>

            <div className='pt-[2rem]'>
                <Button 
                    variant="default" 
                    text={loading ? "Sending OTP..." : "Get OTP"} 
                    disabled={loading} 
                />
            </div>
        </form>
    );
}