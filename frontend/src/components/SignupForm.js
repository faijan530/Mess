import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../axiosConfig";
function SignupForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

   try {
  await api.post("/auth/register", form);
  alert("Registration successful. Please login.");
  navigate("/login");
} catch (err) {
  if (err.response?.status === 409) {
    setError("User already exists");
  } else {
    setError("Registration failed");
  }
}

  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Create Account ✨
        </h2>

        {error && (
          <p className="bg-red-100 text-red-600 px-3 py-2 rounded mb-4">
            {error}
          </p>
        )}

        <label className="block mb-2 text-sm font-medium">Username</label>
        <input
          type="text"
          name="username"
          required
          onChange={handleChange}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
          placeholder="Enter username"
        />

        <label className="block mb-2 text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          required
          onChange={handleChange}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
          placeholder="Enter email"
        />

        <label className="block mb-2 text-sm font-medium">Password</label>
        <input
          type="password"
          name="password"
          required
          onChange={handleChange}
          className="w-full mb-6 px-4 py-2 border rounded-lg"
          placeholder="Enter password"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Sign Up
        </button>

        <p className="text-sm text-center mt-4 text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignupForm;
