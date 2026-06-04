import Cookies from 'js-cookie';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const BASE_URL_CHAT = process.env.NEXT_PUBLIC_BASE_URL_CHAT;

// Utility functions for common cookie operations
const getAuthData = () => {
    const token = Cookies.get('account_verification_token');
    const userCookie = Cookies.get('user');
    const isCOP = Cookies.get('isCOP');
    let user = null;
    let userId = null;

    if (!token || !userCookie) {
        throw new Error('Authentication data missing');
    }

    try {
        user = JSON.parse(userCookie);
        userId = user?.id;
    } catch (error) {
        console.error('Error parsing user data:', error);
        throw new Error('Invalid user data');
    }

    return { token, user, userId, isCOP };
};

// Common headers for API calls
const getHeaders = (token: string) => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
});

export const updateUserAgreement = async ({
    email,
    is_agreement_agreed,
}: {
    email: string;
    is_agreement_agreed: number;
}) => {
    try {
        const response = await fetch(`${BASE_URL}/user-agreement/update`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                is_agreement_agreed,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to update user agreement');
        }

        return response;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
};

export const fetchConversations = async (targetId: number) => {
    try {
        const { token, userId, isCOP } = getAuthData();

        // If COP member, use targetId (memberId), else use userId
        const endpoint = isCOP === "true" 
            ? `${BASE_URL_CHAT}api/messages/${targetId}`  // COP viewing member's messages
            : `${BASE_URL_CHAT}api/messages/${userId}`;   // Regular user viewing their messages

        const response = await fetch(endpoint, {
            method: 'GET',
            headers: getHeaders(token),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch conversations');
        }

        return response.json();
    } catch (error) {
        console.error('Error fetching conversations:', error);
        throw error;
    }
};

export const sendMessage = async (memberId: number, message: string) => {
    try {
        const { token, userId, isCOP } = getAuthData();

        // Only send receiver_id based on isCOP status
        const requestBody = isCOP === "true" 
            ? {
                receiver_id: memberId,  // For COP members, send to the selected member
                message
              }
            : {
                receiver_id: userId,    // For regular users, send to themselves
                message
              };
        
        console.log('Sending message with:', {
            isCOP,
            ...requestBody
        });

        const response = await fetch(`${BASE_URL_CHAT}api/messages`, {
            method: 'POST',
            headers: getHeaders(token),
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error('Failed to send message');
        }

        return response.json();
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};

export const fetchMembersList = async () => {
    try {
        const { token } = getAuthData();

        const response = await fetch(`${BASE_URL_CHAT}api/getUsersList`, {
            method: 'GET',
            headers: getHeaders(token),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch members list');
        }

        return response.json();
    } catch (error) {
        console.error('Error fetching members list:', error);
        throw error;
    }
};