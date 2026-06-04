'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from './Button';
import Cookies from 'js-cookie';
import CustomModal from '../modal/CustomModal';
import LoginForm from '../form/LoginForm';
import LoginVerify from '../form/LoginVerify';
import { useAuth } from '@/hooks/AuthContext';

const RoleGroupButton: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [email, setEmail] = useState("");
    const router = useRouter();
    const { isAuthenticated, logout } = useAuth();

    const handleClick = async () => {
        if (isAuthenticated) {
            try {
                // Call the logout function from AuthContext
                logout();
                
                // Clear all relevant cookies
                Cookies.remove('account_verification_token');
                Cookies.remove('is_agreement_agreed');
                Cookies.remove('user');
                
                // Redirect to home page
                router.push('/');
                router.refresh(); // Force a refresh to update the UI
            } catch (error) {
                console.error('Error during logout:', error);
            }
        } else {
            // Handle login modal
            setIsModalOpen(true);
            setIsOtpSent(false);
            setEmail("");
        }
    };

    const handleOtpRequest = (email: string) => {
        setEmail(email);
        setIsOtpSent(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setIsOtpSent(false);
        setEmail("");
    };

    const handleEditEmail = () => {
        setIsOtpSent(false);
    };

    return (
        <>
            <Button 
                variant={isAuthenticated ? 'primary' : 'default'} 
                text={isAuthenticated ? 'Logout' : 'Login'} 
                onClick={handleClick} 
            />
            <div className='w-full'>
                <CustomModal isOpen={isModalOpen} onClose={handleModalClose}>
                    {!isOtpSent ? (
                        <LoginForm 
                            onOtpRequest={handleOtpRequest}
                            initialEmail={email}
                        />
                    ) : (
                        <LoginVerify 
                            isOtpSent={true} 
                            email={email}
                            onEditEmail={handleEditEmail}
                        />
                    )}
                </CustomModal>
            </div>
        </>
    );
};

export default RoleGroupButton;
