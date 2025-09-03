import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.5 }}
      className="p-8"
    >
      
    <div className="min-h-screen bg-gray-50 text-gray-800">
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
      <div className="p-8 max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-800 mb-6">Contact Us</h1>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
          <textarea placeholder="Your Message" rows="5" className="w-full p-3 border rounded"></textarea>
          <button className="bg-blue-700 text-white px-5 py-3 rounded hover:bg-blue-800">Send Message</button>
        </form>
      </div>
    </div>
    </motion.div>
  );
};
