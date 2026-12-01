
import React from 'react'

const Profile_mini = ({ name, image, email }) => {
  return (
    <div className="flex items-center gap-3 rounded-xl p-3 hover:bg-gray-50 transition">
      
      <img
        src={image || "https://ui-avatars.com/api/?name=User&background=e0e7ff&color=4338ca"}
        alt={name || "User"}
        className="w-11 h-11 rounded-full object-cover border border-gray-200"
      />

      <div className="flex flex-col min-w-0">
        <p className="font-semibold text-gray-800 text-sm truncate">
          {name || "Unknown User"}
        </p>

        <p className="text-xs text-gray-500 truncate">
          {email}
        </p>
      </div>

    </div>
  )
}

export default Profile_mini
