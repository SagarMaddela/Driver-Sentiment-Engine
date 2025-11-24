import { useState, useEffect } from "react";
import axios from "../utils/axios";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  // feedback inputs
  const [rating, setRating] = useState(0);
  const [rideQuality, setRideQuality] = useState(0);
  const [drivingBehavior, setDrivingBehavior] = useState(0);
  const [cleanliness, setCleanliness] = useState(0);
  const [onTime, setOnTime] = useState(0);
  const [comment, setComment] = useState("");

  // Drivers list & selected driver
  const [drivers, setDrivers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState("");

  // popup states
  const [popupMsg, setPopupMsg] = useState("");
  const [popupError, setPopupError] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  function showPopupMessage(msg, isError = false) {
    setPopupMsg(msg);
    setPopupError(isError);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  }

  // ⭐ FETCH DRIVERS FROM BACKEND
  useEffect(() => {
    async function fetchDrivers() {
      try {
        const res = await axios.get("/getDrivers"); // API call
        setDrivers(res.data.drivers);
      } catch (error) {
        console.error(error);
        showPopupMessage("Failed to load drivers", true);
      }
    }
    fetchDrivers();
  }, []);

  // STAR COMPONENT
  const StarRating = ({ value, setValue }) => {
    return (
      <div className="flex space-x-1 cursor-pointer">
        {[1, 2, 3, 4, 5].map((num) => (
          <svg
            key={num}
            onClick={() => setValue(num)}
            className={`w-8 h-8 ${
              num <= value ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.359 2.44a1 1 0 00-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.359-2.44a1 1 0 00-1.175 0l-3.359 2.44c-.785.57-1.84-.197-1.54-1.118l1.287-3.946a1 1 0 00-.364-1.118L2.075 9.373c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.946z" />
          </svg>
        ))}
      </div>
    );
  };

  async function handleSubmit(e) {
    e.preventDefault();

    if (!selectedDriver) return showPopupMessage("Please select a driver", true);
    if (rating === 0) return showPopupMessage("Overall Rating is required!", true);

    try {
      const res = await axios.post("/create", {
        driver: selectedDriver,
        rating,
        comment,
        rideQuality,
        drivingBehavior,
        cleanliness,
        onTime,
      });

      showPopupMessage("Feedback submitted successfully!", false);

      // Reset form
      setSelectedDriver("");
      setRating(0);
      setRideQuality(0);
      setDrivingBehavior(0);
      setCleanliness(0);
      setOnTime(0);
      setComment("");

    } catch (error) {
      console.error(error);
      const msg =
        error.response?.data?.message || "Error submitting feedback";
      showPopupMessage(msg, true);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-10 relative">

      {/* Popup */}
      {showPopup && (
        <div className="fixed top-5 z-50">
          <div
            className={`px-6 py-3 rounded-lg shadow text-white ${
              popupError ? "bg-red-600" : "bg-green-600"
            }`}
          >
            {popupMsg}
          </div>
        </div>
      )}

      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          Submit Your Feedback
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Driver Selection */}
          <div>
            <label className="block font-semibold mb-2">Select Driver</label>
            <select
              value={selectedDriver}
              onChange={(e) => setSelectedDriver(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Choose Driver --</option>
              {drivers.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name} ({d.email})
                </option>
              ))}
            </select>
          </div>

          {/* Overall Rating */}
          <div>
            <label className="block font-semibold mb-2">
              Overall Rating
            </label>
            <StarRating value={rating} setValue={setRating} />
          </div>

          {/* Ride Quality */}
          <div>
            <label className="block font-semibold mb-2">
              Ride Quality
            </label>
            <StarRating value={rideQuality} setValue={setRideQuality} />
          </div>

          {/* Driving Behavior */}
          <div>
            <label className="block font-semibold mb-2">
              Driving Behavior
            </label>
            <StarRating value={drivingBehavior} setValue={setDrivingBehavior} />
          </div>

          {/* Cleanliness */}
          <div>
            <label className="block font-semibold mb-2">Cleanliness</label>
            <StarRating value={cleanliness} setValue={setCleanliness} />
          </div>

          {/* On Time */}
          <div>
            <label className="block font-semibold mb-2">On Time</label>
            <StarRating value={onTime} setValue={setOnTime} />
          </div>

          {/* Comment */}
          <div>
            <label className="block font-semibold mb-2">Comment</label>
            <textarea
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Share your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
