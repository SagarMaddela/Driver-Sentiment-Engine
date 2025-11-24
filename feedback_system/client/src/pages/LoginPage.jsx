import { useState } from "react";
import axios from "../utils/axios.js";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const [errorMsg, setErrorMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  async function handlelogin(e) {
    e.preventDefault();

    try {
      const response = await axios.post("/signin", { email, password });

      console.log(response.data);

      const userRole = response.data.user?.role;
      if (userRole === "Admin") {
        navigate("/admin-home");
      } 
      else {
        navigate("/home");
      }

    } catch (error) {
      console.error(error);

      const message = error.response?.data?.message || "Something went wrong";

      setErrorMsg(message);
      setShowPopup(true);

      setTimeout(() => setShowPopup(false), 3000);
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
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="•••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            onClick={handlelogin}
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
