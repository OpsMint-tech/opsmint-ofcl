import React from "react";
import { useRouter } from "next/navigation";
import Image from 'next/image';

interface User {
    member_id: number;
    name: string;
    email: string;
    avatar: string;
    role: string;
    updated_at: string;
}

interface TableProps {
    users: User[];
}

const Table: React.FC<TableProps> = ({ users }) => {
    const router = useRouter();
    return (
        <div className="w-full overflow-x-auto overflow-y-auto custom-scrollbar">
            {users.length > 0 ? (
                <table className="w-full border border-gray-200 rounded-lg bg-white table-auto">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 text-left text-gray-700 text-sm md:text-base whitespace-nowrap">
                                Name
                            </th>
                            <th className="px-4 py-3 text-left text-gray-700 text-sm md:text-base whitespace-nowrap">
                                Email
                            </th>
                            <th className="px-4 py-3 text-left text-gray-700 text-sm md:text-base whitespace-nowrap">
                                Date
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr
                                key={user.member_id ?? user.email}
                                className="border-b last:border-none hover:bg-gray-100 transition cursor-pointer"
                                onClick={() => router.push(`/chat/${user.member_id}`)}
                            >
                                <td className="px-4 py-3 flex items-center space-x-3 whitespace-nowrap">
                                    <div className="relative w-8 h-8 md:w-10 md:h-10">
                                        <Image
                                            src={user.avatar || "/images/User.png"}
                                            alt={user.name}
                                            fill
                                            sizes="40px"
                                            className="rounded-full object-cover"
                                            priority={false}
                                        />
                                    </div>
                                    <span className="text-gray-900 font-medium text-sm md:text-base">
                                        {user.name}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-gray-500 text-sm md:text-base whitespace-nowrap">
                                    {user.email}
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-sm md:text-base whitespace-nowrap">
                                    {new Date(user.updated_at).toLocaleString("en-US", {
                                        year: "numeric",
                                        month: "short",
                                        day: "2-digit",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        second: "2-digit",
                                        hour12: true,
                                    })}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="text-center py-6 text-gray-500 text-lg font-medium">
                    No members are available.
                </div>
            )}
        </div>
    );
};

export default Table;
