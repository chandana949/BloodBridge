import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function CreateRequest() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [urgency, setUrgency] = useState("NORMAL");
  const [unitsNeeded, setUnitsNeeded] = useState(1);
  const [hospital, setHospital] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await api.post("/requests", {
        bloodGroup,
        city,
        urgency,
        unitsNeeded,
        hospital,
        message,
      });

      alert("Request Created Successfully");

      console.log(response.data);

      setBloodGroup("");
      setCity("");
      setHospital("");
      setMessage("");
      setUnitsNeeded(1);
      setUrgency("NORMAL");
    } catch (error) {
      console.error(error);
      alert("Failed to create request");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="p-8">
        <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

          <h1 className="text-2xl font-bold mb-6">
            Create Blood Request
          </h1>

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Blood Group"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <select
            className="w-full border p-3 rounded mb-3"
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
          >
            <option value="NORMAL">NORMAL</option>
            <option value="URGENT">URGENT</option>
          </select>

          <input
            type="number"
            className="w-full border p-3 rounded mb-3"
            placeholder="Units Needed"
            value={unitsNeeded}
            onChange={(e) => setUnitsNeeded(Number(e.target.value))}
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Hospital"
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded mb-3"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="bg-red-600 text-white px-5 py-3 rounded"
          >
            Submit Request
          </button>

        </div>
      </div>
    </div>
  );
}