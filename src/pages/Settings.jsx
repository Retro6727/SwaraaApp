import React, { useState } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [avatar, setAvatar] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
        reader.onloadend = () => {
          setAvatar(reader.result);
        };
        reader.readAsDataURL(file);
    }
  };

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">Settings</h1>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-6">
        {["profile", "security", "privacy", "notifications"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === tab
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <section className="bg-white p-6 rounded-lg shadow">
        {activeTab === "profile" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
            <div className="mb-4">
              <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="avatarUpload"
            />
            <label
              htmlFor="avatarUpload"
              className="cursor-pointer w-full block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
            >
              Change Avatar
            </label>
            {avatar && (<div className="mt-4">
              <img
                src={avatar}
                alt="User Avatar"
                className="w-54 h-54 rounded-full mx-auto mb-4"
              />
            </div>)}
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Username</label>
              <input type="text" defaultValue="john_doe" className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Email</label>
              <input type="email" defaultValue="john_doe@example.com" className="w-full p-2 border rounded" />
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg shadow">
                Save Changes
            </button>
          </>
        )}

        {activeTab === "security" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Security Settings</h2>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Change Password</label>
              <input type="password" placeholder="New Password" className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Two-Factor Authentication</label>
              <input type="checkbox" /> Enable 2FA
            </div>
          </>
        )}

        {activeTab === "privacy" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Privacy Settings</h2>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Profile Visibility</label>
              <select className="w-full p-2 border rounded">
                <option>Public</option>
                <option>Friends Only</option>
                <option>Private</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Blocked Users</label>
              <p className="text-gray-600 text-sm">No blocked users yet.</p>
            </div>
          </>
        )}

        {activeTab === "notifications" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Notification Settings</h2>
            <div className="mb-4">
              <label><input type="checkbox" /> Email Notifications</label>
            </div>
            <div className="mb-4">
              <label><input type="checkbox" /> Push Notifications</label>
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-semibold text-gray-700">Frequency</label>
              <select className="w-full p-2 border rounded">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Never</option>
              </select>
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default Settings;