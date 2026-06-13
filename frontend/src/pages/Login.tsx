import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-pink-500 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">

          <div className="text-6xl mb-3">
            ❤️
          </div>

          <h1 className="text-4xl font-bold text-red-600">
            BloodBridge
          </h1>

          <p className="text-gray-500 mt-2">
            Smart Donor-Recipient Matching System
          </p>

        </div>

        <input
          className="w-full border border-gray-300 p-3 rounded-xl mb-4"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="w-full border border-gray-300 p-3 rounded-xl mb-6"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Login
        </button>

        <button
          onClick={() =>
            navigate("/register")
          }
          className="w-full mt-4 border border-red-600 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}