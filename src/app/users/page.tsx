'use client'

import React, { useEffect, useState } from "react";
import Table from "../_components/table/table";
import { fetchMembersList } from "@/services/chatApi";
import Loader from "../_components/loader/Loader";

const Users: React.FC = () => {

    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getConversations = async () => {
            try {
                const data = await fetchMembersList();
                setLoading(false);
                setMembers(data);
            } catch (error) {
                console.error('Error fetching conversations:', error);
                setLoading(false)
            }
        };

        getConversations();
    }, [])

    return (

        <div className="mx-auto max-w-[1700px]">
            <div className="relative w-full lg:px-[10rem] px-4 py-[2.25rem] bg-gray-50">
                <div className="relative flex flex-col h-[80vh] md:max-w-[70rem] w-full rounded-[1rem] bg-white text-neutral-800 dark:text-gray-700 md:max-w-full sm:p-4 p-4 z-50 overflow-y-auto ">
                    <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">User List</h2>
                    {!loading ? (<Table users={members} />) : (<div className="flex items-center justify-center h-full">
                        <Loader size="large" />
                    </div>)}

                </div>
            </div>
        </div>

    );
};

export default Users;
