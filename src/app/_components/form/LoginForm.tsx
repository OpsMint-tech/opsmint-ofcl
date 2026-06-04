"use client";

import { useState, useCallback } from "react";
import Button from "../button/Button";
import { handleLoginOtp } from "@/services/heroSectionApi";
import { validateField, validationRules, debounce } from '@/services/validation';
import FormInput from './inputs/FormInput';

interface LoginFormProps {
    onOtpRequest: (email: string) => void;
    initialEmail?: string;
}

export default function LoginForm({ onOtpRequest, initialEmail = '' }: LoginFormProps) {
    const [email, setEmail] = useState(initialEmail);
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [touched, setTouched] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const validateForm = useCallback(() => {
        const validation = validateField('Email', email, validationRules.email);
        setEmailError(touched ? validation.error : '');
        return validation.isValid;
    }, [email, touched]);

    // Debounced validation
    const debouncedValidate = useCallback(
        () => debounce(validateForm, 300),
        [validateForm]
    );

    const handleInputChange = (value: string) => {
        setEmail(value);
        if (!touched) {
            setTouched(true);
        }
        debouncedValidate();
    };

    const handleOtpRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccessMessage('');
        setTouched(true);
        
        if (!email.trim()) {
            setEmailError('Email is required');
            return;
        }

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            const response = await handleLoginOtp({ email });

            if (response?.status === "validationException") {
                alert(response.msg); // Show validation error message
                return;
            }

            if (response?.status === "success") {
                alert('OTP has been sent successfully!'); // Show success message in alert
                console.log("Sending OTP Request with:", { email });
                onOtpRequest(email);
            } else {
                // Handle any other error cases
                alert(response?.msg || "Failed to send OTP. Please try again.");
            }
        } catch {
            alert("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="flex flex-col items-center w-full max-w-[26.25rem] p-6 md:p-[1.5rem] bg-white shadow-[0px_8px_36px_rgba(0,0,0,0.1)] rounded-[1.25rem]">
                <h2 className="text-xl md:text-2xl font-bold text-center text-gray-700 mb-4">
                   Login
                </h2>

                <form className="w-full space-y-20" onSubmit={handleOtpRequest}>
                    <FormInput
                        id="email"
                        type="email"
                        label="Email Address"
                        placeholder="eg., johndoe@mail.com"
                        value={email}
                        onChange={handleInputChange}
                        onBlur={() => {
                            setTouched(true);
                            validateForm();
                        }}
                        error={emailError}
                        required
                    />

                    {successMessage && (
                        <div className="text-green-600 text-center font-medium">
                            {successMessage}
                        </div>
                    )}

                    <Button 
                        variant="default" 
                        text={loading ? "Sending OTP..." : "Get OTP"} 
                        disabled={loading} 
                    />
                </form>
            </div>
        </>
    );
}
