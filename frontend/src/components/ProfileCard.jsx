// src/components/ProfileCard.jsx
import React from "react";

const ProfileCard = () => {
  return (
    <div className="flex flex-col items-center justify-center text-white p-6">
      <div className="w-40 h-40 flex items-center justify-center rounded-full border-4 border-red-600 bg-gray-900">
        <span className="text-5xl">👤</span>
      </div>
      <h2 className="text-2xl font-bold mt-4">Your Name</h2>
      <p className="text-gray-400">user@example.com</p>
      
      <div className="flex gap-4 mt-4">
        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl">
          Edit Profile
        </button>
        <button className="bg-gray-700 hover:bg-gray-800 px-4 py-2 rounded-xl">
          Settings
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
