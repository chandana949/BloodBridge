import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-red-600 text-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">
          BloodBridge
        </h1>

        <div className="flex gap-4 items-center">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/requests">Requests</Link>
          <Link to="/create-request">Create Request</Link>
          <Link to="/profile">Profile</Link>

          <button
            onClick={logout}
            className="bg-white text-red-600 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}