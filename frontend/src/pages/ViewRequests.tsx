import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function ViewRequests() {
  const [requests, setRequests] = useState<any[]>([]);
  const [contactInfo, setContactInfo] = useState<any>(null);

  const [bloodFilter, setBloodFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("");

  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const response = await api.get("/requests");
      setRequests(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const acceptRequest = async (id: string) => {
    try {
      await api.post(`/requests/${id}/accept`);

      alert("Request Accepted");

      fetchRequests();
    } catch (error: any) {
  console.error(error);

  alert(
    error?.response?.data?.message ||
    "Failed to accept request"
  );
}
  };

  const revealContact = async (requestId: string) => {
    try {
      const response = await api.get(`/contact/${requestId}`);
      setContactInfo(response.data.donor);
    } catch (error) {
      console.error(error);
      alert("Failed to reveal contact");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = requests.filter((request) => {
    const bloodMatch =
      bloodFilter === "" ||
      request.bloodGroup
        .toLowerCase()
        .includes(bloodFilter.toLowerCase());

    const cityMatch =
      cityFilter === "" ||
      request.city
        .toLowerCase()
        .includes(cityFilter.toLowerCase());

    const urgencyMatch =
      urgencyFilter === "" ||
      request.urgency === urgencyFilter;

    return bloodMatch && cityMatch && urgencyMatch;
  });

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="p-8">

        <h1 className="text-3xl font-bold mb-6">
          Blood Requests
        </h1>

        {/* FILTERS */}

        <div className="bg-white p-5 rounded-xl shadow mb-6 grid md:grid-cols-3 gap-4">

          <input
            className="border p-3 rounded"
            placeholder="Filter Blood Group"
            value={bloodFilter}
            onChange={(e) =>
              setBloodFilter(e.target.value)
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="Filter City"
            value={cityFilter}
            onChange={(e) =>
              setCityFilter(e.target.value)
            }
          />

          <select
            className="border p-3 rounded"
            value={urgencyFilter}
            onChange={(e) =>
              setUrgencyFilter(e.target.value)
            }
          >
            <option value="">
              All Urgencies
            </option>

            <option value="NORMAL">
              NORMAL
            </option>

            <option value="URGENT">
              URGENT
            </option>
          </select>

        </div>

        {contactInfo && (
          <div className="bg-green-100 border border-green-400 p-5 rounded-xl mb-6">
            <h2 className="font-bold text-xl mb-2">
              Donor Contact
            </h2>

            <p>
              <strong>Name:</strong>{" "}
              {contactInfo.name}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {contactInfo.phone}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {contactInfo.email}
            </p>

            <p>
              <strong>Blood Group:</strong>{" "}
              {contactInfo.bloodGroup}
            </p>

            <p>
              <strong>City:</strong>{" "}
              {contactInfo.city}
            </p>
          </div>
        )}

        <div className="grid gap-4">

          {filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white p-5 rounded-xl shadow"
            >
              <h2 className="text-xl font-bold">
                {request.bloodGroup}
              </h2>

              <p>City: {request.city}</p>

              <p>
                Hospital: {request.hospital}
              </p>

              <p>
                Units Needed: {request.unitsNeeded}
              </p>

              <p>
                Urgency: {request.urgency}
              </p>

              <p>
                Status: {request.status}
              </p>

              <div className="flex gap-3 mt-4 flex-wrap">

                {request.status === "OPEN" && (
                  <button
                    onClick={() =>
                      acceptRequest(request.id)
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Accept Request
                  </button>
                )}

                {request.status === "ACCEPTED" && (
                  <button
                    onClick={() =>
                      revealContact(request.id)
                    }
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Reveal Contact
                  </button>
                )}

                <button
                  onClick={() =>
                    navigate(
                      `/matches/${request.id}`
                    )
                  }
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  Find Compatible Donors
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}