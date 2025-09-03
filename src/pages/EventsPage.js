import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";

export default function EventsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  //events detail
  const events = [
    {
      id: 1,
      title: "Birthday Party",
      description: "Celebrate birthdays with custom themes, cakes, and fun!",
      image: "/images/birthday.jpg",
      route: "/events/birthday-party",
    },
    {
      id: 2,
      title: "Wedding Plan",
      description:
        "Make your special day unforgettable with our premium packages.",
      image: "/images/wedding.jpg",
      route: "/events/wedding-plan",
    },
    {
      id: 3,
      title: "Wedding Anniversary",
      description: "Celebrate years of togetherness in style and elegance.",
      image: "/images/wedding-anniversary.jpg",
      route: "/events/wedding-anniversary",
    },
    {
      id: 4,
      title: "Corporate Events",
      description: "Plan meetings, conferences, and business parties with ease.",
      image: "/images/corporate.jpg",
      route: "/events/corporate-events",
    },
    {
      id: 5,
      title: "Baby Shower",
      description: "Host a joyful and memorable baby shower celebration.",
      image: "/images/baby-shower.jpeg",
      route: "/events/baby-shower",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.5 }}
      className="p-8"
    >
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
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
        </nav>
        <div className="p-8">
          <h1 className="text-4xl font-bold text-blue-800 mb-6">All Events</h1>
          <p className="mb-4 text-gray-600">
            Browse upcoming events and book your spot.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <Link
                to={event.route}
                key={i}
                className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition block"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-40 w-full object-cover rounded mb-3"
                />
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
        </div>
      </div>
    </motion.div>
  );
}
