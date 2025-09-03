import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // assuming you're using react-router-dom
import { motion } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";

const pageVariants = {
  initial: { opacity: 0, x: -50 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: 50 },
};

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.5,
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const featuredEvents = [
    {
      title: "Birthday Party",
      description:
        "Celebrate birthdays with joy, fun, and unforgettable memories.",
      route: "/events/birthday-party",
    },
    {
      title: "Wedding Plan",
      description: "Plan your dream wedding with elegance and love.",
      route: "/events/wedding-plan",
    },
    {
      title: "Wedding Anniversary",
      description: "Celebrate years of love and togetherness in style.",
      route: "/events/wedding-anniversary",
    },
  ];

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="p-8"
    >
      <div className="min-h-screen bg-gradient-to-br from-[#fef9f9] to-[#e1ecf7] text-gray-800 font-sans">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
          <div className="text-2xl font-bold text-blue-700">Momentica</div>
          <div className="hidden md:flex space-x-6 font-medium">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/events" className="hover:text-blue-600">
              Events
            </Link>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>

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
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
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
          {/* Mobile toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            <svg
              className="h-6 w-6 text-blue-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white px-6 py-4 space-y-2 shadow-md">
            <Link to="/" className="block hover:text-blue-600">
              Home
            </Link>
            <Link to="/events" className="block hover:text-blue-600">
              Events
            </Link>
            <Link to="/about" className="block hover:text-blue-600">
              About
            </Link>
            <Link to="/contact" className="block hover:text-blue-600">
              Contact
            </Link>
          </div>
        )}

        {/* Hero Section */}
        <header className="text-center py-16 px-6">
          <h1 className="text-5xl font-bold text-blue-800 mb-4">
            Plan. Host. Enjoy.
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Where Ideas Meet Exectuion.
          </p>
          <div className="space-x-4">
            <button className="px-5 py-3 bg-blue-700 text-white rounded-full hover:bg-blue-800">
              Get Started
            </button>
            <Link to="/about">
              <button className="px-5 py-3 border border-blue-700 text-blue-700 rounded-full hover:bg-blue-100">
                About Us
              </button>
            </Link>
          </div>
        </header>

        {/* Features */}
        <section className="px-6 py-12 bg-white text-center">
          <h2 className="text-3xl font-semibold mb-8 text-blue-700">
            Featured Events
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredEvents.map((event, i) => (
              <Link
                to={event.route}
                key={i}
                className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition block"
              >
                <h3 className="text-xl font-bold text-blue-800 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <span className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                  View Details
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-gradient-to-r from-blue-50 to-purple-100 py-12 text-center">
          <h2 className="text-3xl font-semibold text-blue-700 mb-6">
            What Our Users Say
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700">
            <blockquote>
              “Smooth and seamless experience. I loved how easy it was to plan
              everything!”
              <br />
              <span className="not-italic font-medium text-blue-800">
                — Priya M.
              </span>
            </blockquote>
            <blockquote>
              “Great features and a helpful chatbot. Made managing my event
              stress-free.”
              <br />
              <span className="not-italic font-medium text-blue-800">
                — Rohan D.
              </span>
            </blockquote>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white text-center py-6 text-sm text-gray-500 border-t mt-12">
          © 2025 Momentica. All rights reserved.
        </footer>
      </div>
    </motion.div>
  );
}
