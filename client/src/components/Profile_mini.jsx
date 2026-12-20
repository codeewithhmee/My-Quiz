
import React from "react";
import { useNavigate } from "react-router-dom";

const Profile_mini = ({ name, image, email, isVerified, userId }) => {
    const navigate = useNavigate();

    const handleSeePosts = () => {
        if (!userId) return;

        navigate("/dashboard/user-status", {
            state: { userId }
        });
    };

    return (
        <div className="flex items-center gap-3 rounded-xl p-3 hover:bg-gray-50 transition">

            {/* Profile Image */}
            <img
                src={
                    image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}&background=e0e7ff&color=4338ca`
                }
                alt={name || "User"}
                className="w-11 h-11 rounded-full object-cover border border-gray-200"
            />

            {/* User Details */}
            <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">
                        {name || "Unknown User"}
                    </p>

                    {isVerified && (
                        <img
                            src="/verified.png"
                            alt="Verified"
                            className="h-4 w-4 shrink-0"
                        />
                    )}
                </div>

                <p className="text-xs text-gray-500 truncate">
                    {email}
                </p>
            </div>

            {/* See Posts Button */}
            <button
                type="button"
                onClick={handleSeePosts}
                disabled={!userId}
                className="shrink-0 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                See Posts
            </button>

        </div>
    );
};

export default Profile_mini;
