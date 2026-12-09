
import { useState } from "react";
import api from "../axiosConfig";

function AddMessForm({ onMessAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    price: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const locations = ["Wakad", "Akurdi", "Baner"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    /* ✅ Frontend Validation */
    if (Number(formData.price) < 1000) {
      setError("Price must be at least ₹1000");
      return;
    }

    try {
      await api.post("/messes", {
        name: formData.name,
        location: formData.location,
        price: Number(formData.price)
      });

      setMessage("✅ Mess added successfully!");
      setFormData({ name: "", location: "", price: "" });

      if (onMessAdded) onMessAdded();
    } catch (err) {
      setError("❌ Failed to add mess. Please check inputs.");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-6 mb-10">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        ➕ Add New Mess
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Mess Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Mess Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Sai Krupa Mess"
          />
        </div>

        {/* Location Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Location
          </label>
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Monthly Price (₹)
          </label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="3500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Minimum ₹1000 required
          </p>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
        >
          Add Mess
        </button>
      </form>

      {/* Messages */}
      {message && (
        <p className="mt-4 text-green-600 font-medium">{message}</p>
      )}
      {error && (
        <p className="mt-4 text-red-600 font-medium">{error}</p>
      )}
    </div>
  );
}

export default AddMessForm;
