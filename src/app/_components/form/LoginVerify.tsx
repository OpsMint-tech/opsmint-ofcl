'use client'

import React from 'react'
import OtpVerification from './OtpVerification'

interface LoginVerifyProps {
  isOtpSent: boolean;
  email: string;
  fullName?: string;
  selectedInterest?: string;
  onEditEmail?: () => void;
}

const LoginVerify: React.FC<LoginVerifyProps> = ({ isOtpSent, email, fullName, selectedInterest, onEditEmail }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-[26.25rem] p-6 md:p-[1.5rem] bg-white shadow-[0px_8px_36px_rgba(0,0,0,0.1)] rounded-[1.25rem]">
      <h2 className="text-xl md:text-2xl font-bold text-center text-gray-700 mb-4">
        OTP Verification
      </h2>
      {isOtpSent && (
        <OtpVerification
          email={email}
          fullName={fullName || ""}
          selectedInterest={selectedInterest || ""}
          onEditEmail={onEditEmail}
        />
      )}
    </div>
  )
}

export default LoginVerify
