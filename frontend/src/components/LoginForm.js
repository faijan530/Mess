import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../axiosConfig";
import { AuthContext } from "../context/AuthContext";

function LoginForm() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        username: form.username,
        password: form.password
      });

      // ✅ save token via context
      login(res.data.token);

      // ✅ redirect after login
      navigate("/");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
          Login to manage your mess listings
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg 
              focus:ring-2 focus:ring-blue-500 focus:outline-none
              dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg 
              focus:ring-2 focus:ring-blue-500 focus:outline-none
              dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Enter password"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 
            text-white py-2 rounded-lg font-semibold transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
  Sign up
</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
