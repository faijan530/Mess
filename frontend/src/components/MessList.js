import { useEffect, useState } from "react";
import MessCard from "./MessCard";
import api from "../axiosConfig";


function MessList({ refresh }) {   // ✅ refresh prop added
  const [messes, setMesses] = useState([]);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMesses();
  }, [location, refresh]); // ✅ refresh added here

  const fetchMesses = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get(
        location ? `/messes?location=${location}` : "/messes"
      );

      setMesses(res.data);
    } catch (err) {
      setError("Failed to load messes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      {/* Filter */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Mess Listings
        </h2>

        <div className="flex items-center gap-2">
          <span className="text-gray-600 dark:text-gray-300 font-medium">
            Location:
          </span>
          <select
            className="border rounded-lg px-4 py-2 focus:outline-none 
            focus:ring-2 focus:ring-blue-500 
            dark:bg-gray-800 dark:text-white dark:border-gray-600"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All</option>
            <option value="Wakad">Wakad</option>
            <option value="Akurdi">Akurdi</option>
            <option value="Baner">Baner</option>
          </select>
        </div>
      </div>

      {/* States */}
      {loading && (
        <div className="text-center text-gray-500 mt-10">
          ⏳ Loading messes...
        </div>
      )}

      {error && (
        <div className="text-center text-red-500 mt-10">
          ❌ {error}
        </div>
      )}

      {/* Cards */}
      {!loading && !error && (
        <div className="grid gap-5 sm:grid-cols-2">
          {messes.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 mt-10">
              😕 No mess found for selected location
            </div>
          ) : (
            messes.map((mess) => (
              <MessCard key={mess.id} mess={mess} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default MessList;
