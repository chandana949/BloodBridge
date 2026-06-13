import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Matches() {
  const { requestId } = useParams();

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await api.get(`/match/${requestId}`);
      setData(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch matches");
    }
  };

  if (!data) {
    return (
      <div>
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="p-8 max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Compatible Donors
        </h1>

        <div className="bg-white rounded-xl shadow p-5 mb-6">
          <h2 className="text-xl font-bold mb-3">
            Request Details
          </h2>

          <p>
            Blood Group Needed:
            {" "}
            <strong>{data.request.bloodGroup}</strong>
          </p>

          <p>
            City:
            {" "}
            <strong>{data.request.city}</strong>
          </p>

          <p>
            Compatible Groups:
            {" "}
            <strong>
              {data.compatibleBloodGroups.join(", ")}
            </strong>
          </p>

          <p>
            Total Matches:
            {" "}
            <strong>{data.totalMatches}</strong>
          </p>
        </div>

        <div className="grid gap-4">
          {data.donors.map((donor: any) => (
            <div
              key={donor.id}
              className="bg-white rounded-xl shadow p-5"
            >
              <h2 className="text-xl font-bold">
                {donor.name}
              </h2>

              <p>
                Blood Group:
                {" "}
                {donor.bloodGroup}
              </p>

              <p>
                City:
                {" "}
                {donor.city}
              </p>

              <p>
                Verified:
                {" "}
                {donor.isVerified
                  ? "✅ Verified"
                  : "❌ Not Verified"}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}