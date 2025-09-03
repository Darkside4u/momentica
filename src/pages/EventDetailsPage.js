import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function EventDetailsPage() {
  const { eventType } = useParams();
  const navigate = useNavigate();

  const eventDetails = {
    "birthday-party": {
      title: "Birthday Party",
      venue: "Bluez Restaurant - Candlelight Dinner & Terrace Cafe, Ahmedabad",
      budget: "₹50,000 - ₹1,50,000",
      description: "Includes decorations, cake, catering and entertainment.",
    },
    "wedding-plan": {
      title: "Wedding Plan",
      venue: "La Ceremonie - Banquet Hall, Ahmedabad",
      budget: "₹5,00,000 - ₹25,00,000",
      description:
        "Full wedding services with planners, caterers and decorators.",
    },
    "wedding-anniversary": {
      title: "Wedding Anniversary Celebration",
      venue: "Tent Rooftop Restro & Cafe, Ahmedabad",
      budget: "₹1,50,000 - ₹10,00,000",
      description:
        "Customized anniversary celebrations including venue booking, catering, entertainment, and decor.",
    },
    "corporate-events": {
      title: "Corporate Event Management",
      venue: " Jade Luxury, Ahmedabad",
      budget: "₹3,00,000 - ₹50,00,000+",
      description:
        "End-to-end planning and execution of conferences, seminars, product launches, and corporate parties.",
    },
    "baby-shower": {
      title: "Baby Shower Celebration",
      venue: "SKYLINE BANQUET & LAWN, Ahmedabad",
      budget: "₹50,000 - ₹3,00,000",
      description:
        "Themed baby shower arrangements with venue selection, catering, decorations, games, and favors.",
    },
    // Add for other events
  };

  const data = eventDetails[eventType];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-10">
              {/* Back to home button */}
              <button
                onClick={() => navigate('/events')}
                className="mb-6 flex items-center text-blue-700 hover:text-blue-900 font-medium"
              >
                <FaArrowLeft className="mr-2" /> Back to Events
              </button>
    <div className="p-8 max-w-3xl mx-auto bg-white shadow-md rounded-lg mt-4">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">{data?.title}</h1>
      <p>
        <strong>Venue:</strong> {data?.venue}
      </p>
      <p>
        <strong>Budget:</strong> {data?.budget}
      </p>
      <p className="my-4">
        <strong>Description:</strong> {data?.description}
      </p>
      <button
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        onClick={() => navigate(`/events/${eventType}/book`)}
      >
        Book Event
      </button>
    </div>
    </div>
  );
}
