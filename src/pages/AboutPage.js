import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import { useState } from 'react';


export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="p-8"
    >
    <div className="min-h-screen bg-white text-gray-800">
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="text-2xl font-bold text-blue-700">Momentica</div>
        <div className="hidden md:flex space-x-6 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/events" className="hover:text-blue-600">Events</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          {!user ? (
                              <>
                                <Link to="/login">Login</Link>
                                <Link to="/signup">Sign Up</Link>
                              </>
                            ) : (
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
                            )}
        </div>
      </nav>
      <div className="p-8 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-800 mb-6">About Momentica</h1>
        <p className="text-gray-600 mb-4">
          Momentica is your all-in-one solution for planning, managing, and hosting events of all sizes.
          Our mission is to simplify event organization using powerful tools and AI integration.
        </p>
        <p className="text-gray-600 mb-4">
          Whether you're hosting a concert, conference, workshop, or festival, Momentica has you covered.
          We aim to deliver a smooth and professional experience for both organizers and attendees.
        </p>
      </div>
    </div>
    </motion.div>
  );
};
