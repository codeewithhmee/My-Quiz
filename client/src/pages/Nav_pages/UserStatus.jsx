import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import StatusFeed from "../../components/StatusFeed";

const UserStatus = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const userId = location.state?.userId;

    return (
        <div className="min-h-screen bg-white">
            <div className="mx-auto max-w-3xl px-4 py-8">

                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">
                            User Posts
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Updates shared by this user
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                    >
                        Go Back
                    </button>
                </div>

                {/* Without this check, a missing ID would show the whole community feed */}
                {userId ? (
                    <StatusFeed key={userId} userId={userId} />
                ) : (
                    <p role="alert" className="text-sm text-red-700">
                        User ID not found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default UserStatus;