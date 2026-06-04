'use client'

import React, { useState } from 'react'
import SignUpForm from './SignUpForm'
import OtpVerification from './OtpVerification'
import Loader from '../loader/Loader'

function FormContainer() {
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [userData, setUserData] = useState({ email: "", fullName: "", selectedInterest: "" });

    const handleOtpRequest = async (email: string, fullName: string, selectedInterest: string) => {
        setIsLoading(true);
        try {
            setUserData({ email, fullName, selectedInterest });  
            setIsOtpSent(true);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditEmail = () => {
        setIsOtpSent(false); // This will switch back to the form
    };
    
    return (
        <>
            {isLoading && <Loader size="large" />}
            <div className="flex flex-col items-center w-full max-w-[26.25rem] p-6 md:p-[1.5rem] bg-white shadow-[0px_8px_36px_rgba(0,0,0,0.1)] rounded-[1.25rem] z-10">
                <h2 className="text-xl md:text-2xl font-bold text-center text-gray-700 mb-4">
                    {isOtpSent ? "OTP Verification" : "Get Started for Free!!"}
                </h2>

                {!isOtpSent ? (
                    <SignUpForm 
                        onOtpRequest={handleOtpRequest}
                        initialValues={userData}
                    />
                ) : (
                    <OtpVerification   
                        email={userData.email}
                        fullName={userData.fullName}
                        selectedInterest={userData.selectedInterest}
                        onEditEmail={handleEditEmail}
                    />
                )}
            </div>
        </>
    )
}

export default FormContainer