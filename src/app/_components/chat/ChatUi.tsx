'use client'

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Cookies from "js-cookie";
import { fetchConversations, sendMessage } from "@/services/chatApi";
import Pusher from 'pusher-js';
import Button from '../button/Button';
import { useRouter } from 'next/navigation';
import Loader from '../loader/Loader';

type User = {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    user_type_id: number;
    isCOP: boolean;
};

type Message = {
    id: number;
    sender_id: number;
    receiver_id: number;
    message: string;
    is_read: number;
    is_broadcast: number;
    created_at: string;
    updated_at: string;
    sender: User;
    receiver: User;
};

interface MessageProps {
    message: string;
    sender?: {
        name: string;
    };
    created_at: string;
}

interface ChatUIProps {
    memberId: number;
}

const ChatUI: React.FC<ChatUIProps> = ({ memberId }) => {
    const [conversations, setConversations] = useState<Message[]>([]);
    const [inputMessage, setInputMessage] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);
    const [isCOP, setIsCOP] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        // First get the cookie data
        const userCookie = Cookies.get("user");
        const copStatus = Cookies.get("isCOP");
        
        let currentUserId: number | null = null;

        if (userCookie) {
            try {
                const userObject = JSON.parse(userCookie);
                currentUserId = userObject?.id ?? null;
                setUserId(currentUserId);
            } catch (error) {
                console.error("Invalid JSON in user cookie:", error);
            }
        }

        setIsCOP(copStatus || null);

        // If no userId, don't proceed with Pusher setup
        if (!currentUserId) return;

        // Pusher setup
        const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_APP_KEY!, {
            cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER!,
            forceTLS: true,
        });

        // Determine channel name based on isCOP status
        const channelName = copStatus === "true" 
            ? "cop-users-channel"
            : `user-channel.${currentUserId}`;

        console.log('Subscribing to channel:', channelName); // Debug log

        const channel = pusher.subscribe(channelName);

        // Listen for new messages
        channel.bind('chat-event', (data: Message | Message[]) => {
            console.log('Received new message on channel:', channelName, data);

            setConversations(prev => {
                const newMessages = Array.isArray(data) ? data : [data]; // Ensure it's always an array
                const updatedConversations = [...prev, ...newMessages]; // Spread array correctly
                console.log('Updated Conversations:', updatedConversations);
                return updatedConversations;
            });
        });

        // Fetch existing conversations
        const getConversations = async () => {
            try {
                setIsLoading(true);
                const data = await fetchConversations(memberId);
                setConversations(data);
            } catch (error) {
                console.error('Error fetching conversations:', error);
            } finally {
                setIsLoading(false);
            }
        };

        getConversations();

        return () => {
            channel.unbind_all();
            channel.unsubscribe();
            pusher.disconnect();
        };
    }, [userId, memberId]);


    const handleSendMessage = async () => {
        if (!userId || !inputMessage.trim()) {
            console.error('No user ID or message found');
            return;
        }

        try {
            const response = await sendMessage(memberId, inputMessage);
            console.log('Message sent successfully:', response);

            if (response.message) {
                setConversations(prev => [...prev, response.message]);
            }
            setInputMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    // const handleNavigation = () => {
    //     if (isCOP === "true") {
    //         router.back(); // Go to previous page for COP members
    //     } else {
    //         router.push('/'); // Go to home page for regular users
    //     }
    // };

    const DatawombMessage: React.FC<MessageProps> = ({ message, sender, created_at }) => {
        const formatTimeAgo = (timestamp: string) => {
            const now = new Date();
            const messageDate = new Date(timestamp);
            const diffInMilliseconds = now.getTime() - messageDate.getTime();
            const diffInMinutes = Math.floor(diffInMilliseconds / (1000 * 60));
            const diffInHours = Math.floor(diffInMinutes / 60);
            const diffInDays = Math.floor(diffInHours / 24);

            if (diffInMinutes < 1) {
                return 'just now';
            } else if (diffInMinutes < 60) {
                return `${diffInMinutes} min ago`;
            } else if (diffInHours < 24) {
                return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
            } else if (diffInDays < 7) {
                return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
            } else {
                return messageDate.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                });
            }
        };

        const capitalizeEachWord = (str: string) => {
            return str
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        };

        return (
            <div className="w-full flex items-end gap-3 pr-4 sm:pr-4 md:pr-8 lg:pr-16">
                <div className="flex flex-col items-start gap-2">
                    <div className="flex w-8 h-8 p-[0.375rem_0.1875rem_0.375rem_0.125rem] justify-center items-center rounded-[6.1875rem] bg-[#008080]">
                        <Image src={"/images/chatDP.png"} alt={"dp"} width={24} height={24} />
                    </div>
                </div>
                <div className="flex flex-col p-[1.25rem_1.75rem_1.25rem_1.25rem] bg-[#F5F6F7] rounded-[1rem_1rem_1rem_0.25rem] gap-[0.875rem] flex-1">
                    <div className="text-[1.125rem] font-[400] leading-[1.5rem] tracking-[-0.03125rem] text-[#1E293B] self-stretch font-[Satoshi]">
                        {message}
                    </div>
                    <div className="flex items-center gap-[0.9rem]">
                        <span className="text-[1rem] font-medium text-neutral-400">
                            {capitalizeEachWord(sender?.name || 'Datawomb')}
                        </span>
                        <span className="text-[1rem] text-neutral-400">
                            {formatTimeAgo(created_at)}
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    const UserMessage: React.FC<MessageProps> = ({ message }) => (
        <div className="flex items-end self-stretch gap-[0.875rem] md:pl-[8rem] pl-4">
            <div className="flex flex-col flex-1 p-5 bg-gray-500 rounded-[1rem_1rem_0.25rem_1rem] gap-4 text-white text-lg font-medium leading-6">
                {message}
            </div>
        </div>
    );


    return (
        <div className="relative w-full lg:px-[10rem] md:px-[6rem] px-10 py-[2.25rem] bg-gray-50">
            <div className="relative flex flex-col h-[50.875rem] md:max-w-[80vw] w-full pb-5 mb-10 rounded-[1rem] bg-white text-neutral-800 dark:text-gray-700 md:max-w-full z-50">
                <div className="flex items-center justify-between px-[2.25rem] py-[1.25rem] border-b border-[#EFF1F3]">
                    <h1 className="text-[1.25rem] font-[700] leading-[1.5rem] tracking-[-0.03125rem] text-gray-700">
                        Datawomb
                    </h1>
                    {isCOP === "true" && (
                        <div>
                            <Button
                                variant="default"
                                text="Go Back"
                                onClick={() => router.back()}
                            />
                        </div>
                    )}
                </div>

                {/* Chat Container */}
                <div className="flex flex-col flex-1 p-4 h-[40.875rem] overflow-y-auto custom-scrollbar bg-white rounded-[1rem] gap-8 sm:p-4 sm:gap-4 md:p-6 md:gap-6 lg:p-8 lg:gap-8 z-100">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-full">
                            <Loader size="large" />
                        </div>
                    ) : conversations && conversations.length > 0 ? (
                        conversations.map((msg, index) => (
                            <React.Fragment key={index}>
                                {msg.sender_id === userId ? (
                                    <UserMessage
                                        message={msg.message}
                                        created_at={msg.created_at}
                                    />
                                ) : (
                                    <DatawombMessage
                                        message={msg.message}
                                        sender={msg.sender}
                                        created_at={msg.created_at}
                                    />
                                )}
                            </React.Fragment>
                        ))
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            No messages yet. Start a conversation!
                        </div>
                    )}
                </div>

                {/* Input Section */}
                <div className="flex items-center self-stretch gap-4 p-[0.625rem_0.625rem_0.625rem_1.5rem] rounded-[9.375rem] border border-[#EBEDF0] bg-[#FAFBFB]">
                    <input
                        type="text"
                        placeholder="Ask a question..."
                        className="flex-1 p-3 bg-[#FAFBFB] focus:outline-none text-[#94A3B8] text-[1.125rem] font-medium leading-[1.25rem] tracking-[-0.03125rem]"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSendMessage();
                            }
                        }}
                    />
                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd" d="M10.3665 3.92303C13.7997 0.63674 19.3508 0.63674 22.7839 3.92303C26.2387 7.22998 26.2387 12.6081 22.7839 15.9151L13.5112 24.7911C11.0728 27.1252 7.13454 27.1252 4.69613 24.7911C2.23614 22.4363 2.23614 18.602 4.69613 16.2473L13.8354 7.49898C15.2791 6.1171 17.6045 6.1171 19.0482 7.49898C20.5134 8.90152 20.5134 11.192 19.0482 12.5945L9.84214 21.4067C9.49304 21.7409 8.93915 21.7288 8.605 21.3797C8.27084 21.0306 8.28294 20.4767 8.63204 20.1425L17.8381 11.3304C18.5834 10.6169 18.5834 9.47663 17.8381 8.76316C17.0711 8.02904 15.8125 8.02904 15.0455 8.76316L5.90623 17.5115C4.16611 19.1771 4.16611 21.8612 5.90623 23.5269C7.66793 25.2132 10.5394 25.2132 12.3011 23.5269L21.5738 14.6509C24.3087 12.033 24.3087 7.80509 21.5738 5.18721C18.8174 2.54868 14.3331 2.54868 11.5766 5.18721L4.10505 12.3391C3.75596 12.6733 3.20207 12.6612 2.86791 12.3121C2.53375 11.963 2.54586 11.4091 2.89495 11.0749L10.3665 3.92303Z" fill="#6B788E" />
                    </svg> */}
                    <button onClick={handleSendMessage} className="flex items-center justify-center p-[0.375rem] gap-[0.625rem] rounded-[6.25rem] bg-teal-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 20L12 4M12 4L18 10M12 4L6 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[9.625rem] w-full bg-linear-color z-0">
                {/* Content here */}
            </div>
        </div>
    );
};

export default ChatUI;
