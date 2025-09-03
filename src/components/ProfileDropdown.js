// components/ProfileDropdown.jsx
import { useState } from "react";
import SettingsModal from "./SettingsModal";
import { useNavigate } from "react-router-dom";

const ProfileDropdown = () => {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="relative">
      <img
        src={user.image || "https://via.placeholder.com/40"}
        alt="profile"
        className="w-10 h-10 rounded-full cursor-pointer"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-md">
          <div className="px-4 py-2 text-sm">
            <p className="font-semibold">{user.name || "Your name"}</p>
            <p className="text-gray-500">{user.email}</p>
          </div>
          <button onClick={() => navigate("/profile")} className="w-full px-4 py-2 hover:bg-gray-100 text-left">
            My Profile
          </button>
          <button onClick={() => setShowSettings(true)} className="w-full px-4 py-2 hover:bg-gray-100 text-left">
            Settings
          </button>
          <button onClick={logout} className="w-full px-4 py-2 hover:bg-gray-100 text-left">
            Log Out
          </button>
        </div>
      )}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default ProfileDropdown;
