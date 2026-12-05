import React from "react";

const Profile_mini = ({ name, image, email, isVerified }) => {
  console.log(isVerified);
  return (
    <div className="flex items-center gap-3 rounded-xl p-3 hover:bg-gray-50 transition">
      <img
        src={
          image ||
          "https://ui-avatars.com/api/?name=User&background=e0e7ff&color=4338ca"
        }
        alt={name || "User"}
        className="w-11 h-11 rounded-full object-cover border border-gray-200"
      />

      <div className="flex flex-col min-w-0">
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

        <p className="text-xs text-gray-500 truncate">{email}</p>
      </div>
    </div>
  );
};

export default Profile_mini;
