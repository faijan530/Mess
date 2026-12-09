import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import { AuthProvider } from "./context/AuthContext";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className={dark ? "dark" : ""}>
          <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
            
            <Navbar dark={dark} setDark={setDark} />

            <Routes>
              {/* -------- PUBLIC ROUTES -------- */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signup" element={<SignupForm />} />

              {/* -------- PROTECTED ROUTES -------- */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
            </Routes>

          </div>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
