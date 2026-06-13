import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [profile, setProfile] = useState<any>({
    phone: "",
    age: "",
    gender: "",
    bloodGroup: "",
    city: "",
    state: "",
    role: "",
    availableToDonate: true,
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/profile");

      setProfile({
        phone: response.data.phone || "",
        age: response.data.age || "",
        gender: response.data.gender || "",
        bloodGroup: response.data.bloodGroup || "",
        city: response.data.city || "",
        state: response.data.state || "",
        role: response.data.role || "",
        availableToDonate:
          response.data.availableToDonate ?? true,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const updateProfile = async () => {
    try {
      await api.put("/profile", profile);

      alert("Profile Updated Successfully");
    } catch (error) {
      console.error(error);

      alert("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="max-w-2xl mx-auto p-8">

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-3xl font-bold mb-6">
            Profile
          </h1>

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Phone"
            value={profile.phone}
            onChange={(e) =>
              setProfile({
                ...profile,
                phone: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Age"
            value={profile.age}
            onChange={(e) =>
              setProfile({
                ...profile,
                age: Number(e.target.value),
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Gender"
            value={profile.gender}
            onChange={(e) =>
              setProfile({
                ...profile,
                gender: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Blood Group"
            value={profile.bloodGroup}
            onChange={(e) =>
              setProfile({
                ...profile,
                bloodGroup: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="City"
            value={profile.city}
            onChange={(e) =>
              setProfile({
                ...profile,
                city: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="State"
            value={profile.state}
            onChange={(e) =>
              setProfile({
                ...profile,
                state: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Role"
            value={profile.role}
            onChange={(e) =>
              setProfile({
                ...profile,
                role: e.target.value,
              })
            }
          />

          <div className="mb-5 border rounded p-4">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={profile.availableToDonate}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    availableToDonate:
                      e.target.checked,
                  })
                }
              />

              <span className="font-semibold">
                Available To Donate
              </span>
            </label>
          </div>

          <button
            onClick={updateProfile}
            className="bg-blue-600 text-white px-5 py-3 rounded"
          >
            Update Profile
          </button>

        </div>

      </div>
    </div>
  );
}