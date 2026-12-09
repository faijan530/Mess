import { useEffect, useState } from "react";
import api from "../axiosConfig";


function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load profile");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-6">Loading profile...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">👤 User Profile</h2>

      <p className="mb-2">
        <strong>Username:</strong> {profile.username}
      </p>

      {profile.email && (
        <p>
          <strong>Email:</strong> {profile.email}
        </p>
      )}
    </div>
  );
}

export default Profile;
