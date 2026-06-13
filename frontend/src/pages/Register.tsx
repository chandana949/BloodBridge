import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    bloodGroup: "",
    city: "",
    state: "",
    role: "BOTH",
  });

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", form);

      alert("Registration Successful");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-pink-500 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">
          <div className="text-6xl mb-2">❤️</div>

          <h1 className="text-4xl font-bold text-red-600">
            BloodBridge
          </h1>

          <p className="text-gray-500">
            Smart Donor-Recipient Matching System
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            className="border p-3 rounded-xl"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Mobile Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            type="number"
            className="border p-3 rounded-xl"
            placeholder="Age"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <select
            className="border p-3 rounded-xl"
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select
            className="border p-3 rounded-xl"
            value={form.bloodGroup}
            onChange={(e) =>
              setForm({
                ...form,
                bloodGroup: e.target.value,
              })
            }
          >
            <option value="">Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input
            className="border p-3 rounded-xl"
            placeholder="City"
            value={form.city}
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="State"
            value={form.state}
            onChange={(e) =>
              setForm({ ...form, state: e.target.value })
            }
          />

          <select
            className="border p-3 rounded-xl"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="DONOR">Donor</option>
            <option value="RECEIVER">Receiver</option>
            <option value="BOTH">Both</option>
          </select>

          <input
            type="password"
            className="border p-3 rounded-xl"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />
        </div>

        <button
          onClick={handleRegister}
          className="w-full mt-6 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700"
        >
          Create Account
        </button>

      </div>
    </div>
  );
}