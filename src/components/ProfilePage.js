// components/ProfilePage.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    mobile: "",
    location: "",
    image: "",
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data) setUser(data);
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setUser({ ...user, image: reader.result });
    if (file) reader.readAsDataURL(file);
  };

  const saveChanges = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile updated");
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* 🔹 Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <div className="text-2xl font-bold text-blue-700">
          <Link to="/">Momentica</Link>
        </div>

        <div className="flex items-center space-x-6 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/profile" className="hover:text-blue-600">Profile</Link>

          <div className="relative">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              <FaUserCircle className="text-2xl text-blue-700 hover:text-blue-900" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md">
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    <div className="max-w-xl mx-auto mt-20 p-4 bg-white rounded shadow">
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer hover:opacity-80 transition"
          onClick={() => fileInputRef.current.click()}
        >
          <img
            src={user.image || "https://via.placeholder.com/150"}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleImageUpload}
        />
        <p className="font-bold mt-2">{user.email}</p>
        <p className="text-sm text-gray-500">Click image to update</p>
      </div>
      <label>Name</label>
      <input
        className="w-full border p-2 mb-3"
        name="name"
        value={user.name}
        onChange={handleChange}
      />
      <label>Mobile Number</label>
      <input
        className="w-full border p-2 mb-3"
        name="mobile"
        value={user.mobile}
        onChange={handleChange}
      />
      <label>Location</label>
      <input
        className="w-full border p-2 mb-3"
        name="location"
        value={user.location}
        onChange={handleChange}
      />
      <button
        onClick={saveChanges}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Save Changes
      </button>
    </div>
    </div>
  );
};

export default ProfilePage;
