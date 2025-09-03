import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function BookingPage() {
  const { eventType } = useParams();
    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-10">
                  {/* Back to home button */}
                  <button
                    onClick={() => navigate('/events')}
                    className="mb-6 flex items-center text-blue-700 hover:text-blue-900 font-medium"
                  >
                    <FaArrowLeft className="mr-2" /> Back to Events
                  </button>
    <div className="p-8 max-w-2xl mx-auto bg-white shadow rounded-lg mt-4">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">Book {eventType.replace('-', ' ')}</h2>
      <form className="space-y-4">
        <input type="date" className="w-full p-2 border rounded" placeholder="Select Date" required />
        <input type="number" className="w-full p-2 border rounded" placeholder="Total Guests" required />
        <select className="w-full p-2 border rounded">
          <option value="">Select Service Package</option>
          <option>Basic</option>
          <option>Premium</option>
          <option>Luxury</option>
        </select>
        <input type="text" className="w-full p-2 border rounded" placeholder="Price Range (e.g., ₹50,000 - ₹1,00,000)" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Confirm Booking</button>
      </form>
    </div>
    </div>
  );
}
