import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function AdminHome() {
  const [activeTab, setActiveTab] = useState("drivers");

  const [drivers, setDrivers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [analytics, setAnalytics] = useState({
    avgRating: 0,
    avgTextScore: 0,
    totalFeedbacks: 0,
    positive: 0,
    negative: 0,
  });

  useEffect(() => {
    fetchDrivers();
    fetchFeedbacks();
  }, []);

  async function fetchDrivers() {
    try {
      const res = await axios.get("/getDrivers");
      setDrivers(res.data.drivers);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchFeedbacks() {
    try {
      const res = await axios.get("/getfb");

      const fb = res.data.feedbacks || [];
      setFeedbacks(fb);

      // --- ANALYTICS ---
      let totalRating = 0;
      let totalTextScore = 0;
      let positive = 0;
      let negative = 0;

      fb.forEach((f) => {
        totalRating += f.rating;
        totalTextScore += f.autoTextScore;

        const text = f.comment?.toLowerCase() || "";

        if (
          text.includes("good") ||
          text.includes("great") ||
          text.includes("excellent")
        ) {
          positive++;
        }

        if (
          text.includes("bad") ||
          text.includes("worst") ||
          text.includes("rude")
        ) {
          negative++;
        }
      });

      setAnalytics({
        avgRating: (totalRating / fb.length).toFixed(2),
        avgTextScore: (totalTextScore / fb.length).toFixed(2),
        totalFeedbacks: fb.length,
        positive,
        negative,
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">Admin Dashboard</h1>

      {/* TABS */}
      <div className="flex justify-center mb-6">
        <button
          className={`px-6 py-2 rounded-l-lg border ${
            activeTab === "drivers"
              ? "bg-blue-600 text-white"
              : "bg-white text-black"
          }`}
          onClick={() => setActiveTab("drivers")}
        >
          Drivers
        </button>

        <button
          className={`px-6 py-2 rounded-r-lg border ${
            activeTab === "feedback"
              ? "bg-blue-600 text-white"
              : "bg-white text-black"
          }`}
          onClick={() => setActiveTab("feedback")}
        >
          Feedback & Analysis
        </button>
      </div>

      {/* TAB CONTENT */}
      {activeTab === "drivers" && (
        <DriversTab drivers={drivers} />
      )}

      {activeTab === "feedback" && (
        <FeedbackTab feedbacks={feedbacks} analytics={analytics} />
      )}
    </div>
  );
}

/* ----------------------------------------------------------
   DRIVERS TAB COMPONENT
-----------------------------------------------------------*/
function DriversTab({ drivers }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">All Drivers</h2>

      <table className="w-full table-auto">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Score</th>
            <th className="p-2">Feedback Count</th>
          </tr>
        </thead>

        <tbody>
          {drivers.map((d) => (
            <tr key={d._id} className="border-b">
              <td className="p-2">{d.name}</td>
              <td className="p-2">{d.email}</td>
              <td className="p-2 font-bold text-blue-600">
                {d.score ?? 0}/100
              </td>
              <td className="p-2">{d.count ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ----------------------------------------------------------
   FEEDBACK TAB COMPONENT
-----------------------------------------------------------*/
function FeedbackTab({ feedbacks, analytics }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Feedback Analysis</h2>

      {/* ANALYTICS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <AnalyticsCard title="Avg Rating" value={analytics.avgRating} />
        <AnalyticsCard title="Avg Text Score" value={analytics.avgTextScore} />
        <AnalyticsCard title="Total Feedback" value={analytics.totalFeedbacks} />
        <AnalyticsCard title="Positive Comments" value={analytics.positive} />
        <AnalyticsCard title="Negative Comments" value={analytics.negative} />
      </div>

      <h3 className="text-xl font-semibold mb-2">Recent Feedback</h3>

      <div className="space-y-3">
        {feedbacks.slice(0, 10).map((f) => (
          <div
            key={f._id}
            className="border p-4 rounded-lg bg-gray-50 shadow-sm"
          >
            <p className="text-gray-700">
              <span className="font-bold">Driver:</span> {f.Driver?.name}
            </p>

            <p className="text-gray-700">
              <span className="font-bold">Rating:</span> {f.rating}
            </p>

            <p className="text-gray-700">
              <span className="font-bold">Text Score:</span>{" "}
              {f.autoTextScore}
            </p>

            <p className="text-gray-700">
              <span className="font-bold">Comment:</span> {f.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
   ANALYTICS CARD COMPONENT
-----------------------------------------------------------*/
function AnalyticsCard({ title, value }) {
  return (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-md text-center">
      <p className="text-lg font-semibold text-gray-700">{title}</p>
      <p className="text-3xl font-bold text-blue-600">{value}</p>
    </div>
  );
}
