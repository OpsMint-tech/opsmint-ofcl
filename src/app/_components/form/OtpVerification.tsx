"use client";

import { useState, useEffect } from "react";
import Button from "../button/Button";
import { handleCreateOtp, verifyOtp } from "@/services/heroSectionApi";
import FormLabel from "./FormLabel";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useAuth } from "@/hooks/AuthContext";
import { validateField, validationRules } from '@/services/validation';

interface OtpVerificationProps {
    email: string;
    fullName: string;
    selectedInterest: string;
    onEditEmail?: () => void;
}

export default function OtpVerification({ 
    email, 
    fullName, 
    selectedInterest,
    onEditEmail 
}: OtpVerificationProps) {
    const [otp, setOtp] = useState("");
    const [countdown, setCountdown] = useState(600); // 10 minutes in seconds
    const [isResendDisabled, setIsResendDisabled] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitHidden, setIsSubmitHidden] = useState(false);
    const [otpError, setOtpError] = useState("");
    const { login } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setIsResendDisabled(false);
        }
    }, [countdown]);

    const validateOtp = (value: string) => {
        const validation = validateField('OTP', value, validationRules.otp);
        setOtpError(validation.error);
        return validation.isValid;
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateOtp(otp)) {
            return;
        }

        setIsLoading(true);
        setOtpError("");

        try {
            const response = await verifyOtp(
                String(email),
                String(fullName),
                String(selectedInterest),
                Number(otp)
            );

            if (response?.status === "success") {
                // Ensure the response matches the LoginUserData interface
                const loginData = {
                    token: response.account_verification_token,
                    user: response.user,
                    isCOP: response.isCOP
                };

                // Call the login function with the properly typed data
                login(loginData);

                // Set cookies
                Cookies.set("is_agreement_agreed", JSON.stringify(response.is_agreement_agreed), { expires: 7 });
                Cookies.set("account_verification_token", response.account_verification_token, { expires: 7 });
                Cookies.set("isCOP", JSON.stringify(response.isCOP), { expires: 7 });
                Cookies.set("user", JSON.stringify(response.user), { expires: 7 });

                if (response.isCOP) {
                    router.replace("/users");
                } else if (response.is_agreement_agreed) {
                    router.replace("/chat");
                } else {
                    router.replace("/framework");
                }
            } else {
                // Handle error response
                setOtpError(response?.msg || "Invalid OTP");
            }
        } catch (error) {
            if (error instanceof Error) {
                setOtpError(error.message || "An error occurred!");
            } else {
                setOtpError("An error occurred!");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        if (minutes > 0) {
            return `${minutes} min${minutes > 1 ? 's' : ''} ${remainingSeconds > 0 ? `${remainingSeconds}s` : ''}`;
        }
        return `${remainingSeconds}s`;
    };

    const handleResendOtp = async () => {
        try {
            setIsResendDisabled(true);
            setCountdown(600); // Reset to 10 minutes
            setOtp(""); // Clear OTP input
            setOtpError(""); // Clear any previous errors
            
            const response = await handleCreateOtp({
                email,
                first_name: fullName,
                interest: selectedInterest,
            });

            if (response?.status !== "success") {
                throw new Error(response?.msg || "Failed to resend OTP");
            }
        } catch (error) {
            console.error("Error resending OTP:", error);
            setIsResendDisabled(false);
            setCountdown(0);
        }
    };

    return (
        <>
            <p className="flex items-center text-neutral-500 text-center text-base font-medium leading-6 tracking-[-0.03125rem] mb-4">
                Email sent to
                <span className="text-neutral-800 font-medium ml-1">{email}</span>
                <button 
                    onClick={onEditEmail}
                    className="ml-1 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    title="Edit email"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                        <g id="edit">
                            <path id="icon" d="M4.25 14.25H5.31875L12.65 6.91875L11.5813 5.85L4.25 13.1812V14.25ZM2.75 15.75V12.5625L12.65 2.68125C12.8 2.54375 12.9656 2.4375 13.1469 2.3625C13.3281 2.2875 13.5188 2.25 13.7188 2.25C13.9187 2.25 14.1125 2.2875 14.3 2.3625C14.4875 2.4375 14.65 2.55 14.7875 2.7L15.8188 3.75C15.9688 3.8875 16.0781 4.05 16.1469 4.2375C16.2156 4.425 16.25 4.6125 16.25 4.8C16.25 5 16.2156 5.19062 16.1469 5.37187C16.0781 5.55312 15.9688 5.71875 15.8188 5.86875L5.9375 15.75H2.75ZM12.1063 6.39375L11.5813 5.85L12.65 6.91875L12.1063 6.39375Z" fill="#1E2939" />
                        </g>
                    </svg>
                </button>
            </p>

            <form className="w-full space-y-4" onSubmit={handleVerifyOtp}>
                <div className="flex flex-col gap-2">
                    <FormLabel htmlFor="otp" required>
                        OTP
                    </FormLabel>

                    <input
                        id="otp"
                        type="number"
                        placeholder="Enter OTP here"
                        value={otp}
                        onChange={(e) => {
                            setOtp(e.target.value);
                            validateOtp(e.target.value);
                            if (e.target.value.length === 4) {
                                setIsSubmitHidden(false);
                            }
                        }}
                        className={`flex w-full p-[0.875rem] px-4 items-center gap-[0.375rem] rounded-lg border 
                            ${otpError ? 'border-red-600 focus:ring-red-600' : 'border-gray-300 focus:ring-teal-500'} 
                            bg-white focus:ring-2 focus:outline-none
                            ${otpError ? 'focus:border-red-600' : 'focus:border-teal-500'}
                            transition-colors duration-200
                            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
                    />
                    {otpError && (
                        <span className="text-sm text-red-600">{otpError}</span>
                    )}
                </div>

                {/* Resend OTP Timer */}
                <div className="flex justify-start self-stretch text-neutral-800 text-base font-medium leading-6 tracking-[-0.03125rem]">
                    {isResendDisabled ? (
                        <>
                            Resend OTP in{" "}
                            <span className="text-neutral-800 font-bold ml-1">
                                {formatTime(countdown)}
                            </span>
                        </>
                    ) : (
                        <Button 
                            text="Resend OTP" 
                            onClick={handleResendOtp} 
                            disabled={isResendDisabled} 
                            variant="default" 
                        />
                    )}
                </div>

                {/* Submit Button */}
                {!isSubmitHidden && (
                    <Button
                        text={isLoading ? "Verifying..." : "Submit"}
                        disabled={isLoading || otp.length !== 4}
                        variant="default"
                    />
                )}
            </form>
        </>
    );
}
