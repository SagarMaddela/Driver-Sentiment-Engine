import { useState } from "react";
import axios from "../utils/axios.js";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // popup states
  const [errorMsg, setErrorMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  function showError(message) {
    setErrorMsg(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000); // auto hide
  }

  async function handleSignup(e) {
    e.preventDefault();

    // ---- FRONTEND VALIDATION ----
    if (!name || !email || !password) {
      return showError("All fields are required!");
    }

    if (password.length < 6) {
      return showError("Password must be at least 6 characters long.");
    }

    try {
      const response = await axios.post("/signup", {
        name,
        email,
        password,
      });

      console.log(response.data);
      navigate("/home");

    } catch (error) {
      console.error(error);

      const msg =
        error.response?.data?.message || "Something went wrong. Try again.";

      showError(msg);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4 relative">

      {/* Popup */}
      {showPopup && (
        <div className="absolute top-5">
          <div className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
            {errorMsg}
          </div>
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            onClick={handleSignup}
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
