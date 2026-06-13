import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get("/stats");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-gray-500 text-sm">
              Total Users
            </h2>

            <p className="text-4xl font-bold mt-2">
              {stats.totalUsers}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-gray-500 text-sm">
              Total Requests
            </h2>

            <p className="text-4xl font-bold mt-2">
              {stats.totalRequests}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-gray-500 text-sm">
              Open Requests
            </h2>

            <p className="text-4xl font-bold mt-2 text-red-600">
              {stats.openRequests}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-gray-500 text-sm">
              Accepted Requests
            </h2>

            <p className="text-4xl font-bold mt-2 text-green-600">
              {stats.acceptedRequests}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-gray-500 text-sm">
              Verified Users
            </h2>

            <p className="text-4xl font-bold mt-2 text-blue-600">
              {stats.verifiedUsers}
            </p>
          </div>

        </div>

        <div className="mt-10 bg-white rounded-2xl shadow p-8">
          <h2 className="text-2xl font-bold mb-4">
            Welcome to BloodBridge
          </h2>

          <p className="text-gray-600">
            BloodBridge helps connect blood donors and recipients through secure authentication, intelligent donor matching, request management, and contact sharing.
          </p>
        </div>

      </div>
    </div>
  );
}