import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar({ dark, setDark }) {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  return (
    <header className="bg-blue-600 dark:bg-gray-800 text-white shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          🍽️ MessMate
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* NOT LOGGED IN */}
          {!user && (
            <>
              <Link
                to="/login"
                className={`px-4 py-2 rounded-lg bg-white text-blue-600 font-semibold ${
                  location.pathname === "/login" && "opacity-80"
                }`}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-700"
              >
                Signup
              </Link>
            </>
          )}

          {/* LOGGED IN */}
          {user && (
            <>
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg bg-white text-blue-600 font-semibold"
              >
                Dashboard
              </Link>

              <Link
                to="/profile"
                className="px-4 py-2 rounded-lg bg-white text-blue-600 font-semibold"
              >
                Profile
              </Link>

              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}

          {/* Dark Mode */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-2 rounded-lg bg-white text-gray-800 dark:bg-gray-700 dark:text-white"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
