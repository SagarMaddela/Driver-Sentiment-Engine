export default function LandingPage() {
    return (
      <div className="bg-gray-100 min-h-screen">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 bg-white shadow">
          <h1 className="text-2xl font-bold">RideX</h1>
          <div className="space-x-4">
            <a href="/login" className="text-gray-700 hover:text-black">
              Login
            </a>
            <a
              href="/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Sign Up
            </a>
          </div>
        </nav>
  
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center text-center p-10 mt-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Fast & Safe Rides, Anytime
          </h2>
  
          <p className="text-gray-600 max-w-xl mb-8">
            Experience seamless travel with trusted drivers, quick booking and
            real-time tracking.
          </p>
  
          <a
            href="/signup"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700"
          >
            Get Started
          </a>
        </div>
      </div>
    );
  }
  