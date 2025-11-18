import React, { useState, useContext } from "react";
import { Mail, Lock, UserCircle, ArrowRight } from "lucide-react";
import { AuthLoginContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login, isLoggedIn } = useContext(AuthLoginContext);
  const navigate = useNavigate();

  "Login component rendered - isLoggedIn:", isLoggedIn;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    ("Login attempt started");

    // Simulate login delay
    setTimeout(() => {
      const userData = {
        name: email.split("@")[0] || "User",
        email: email || "user@leadtracker.com",
        role: "Sales Manager",
      };

      "Calling login with:", userData;
      login(userData);
      setIsLoading(false);
      ("Navigating to /leadlist");
      navigate("/leadlist");
    }, 800);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);

    ("Demo login started");

    setTimeout(() => {
      const userData = {
        name: "Demo User",
        email: "demo@leadtracker.com",
        role: "Sales Manager",
      };

      "Calling login with:", userData;
      login(userData);
      setIsLoading(false);
      ("Navigating to /leadlist");
      navigate("/leadlist");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg">
            <UserCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-blue-900 mb-2">
            Lead Tracker
          </h1>
          <p className="text-blue-600">Manage your leads efficiently</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-900 mb-6 text-center">
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-blue-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-blue-700">Remember me</span>
              </label>
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logging in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-blue-600 font-medium">
                OR
              </span>
            </div>
          </div>

          {/* Demo Login Button */}
          <button
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="w-full bg-blue-50 text-blue-700 py-3 rounded-lg font-semibold hover:bg-blue-100 transition border-2 border-blue-200 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Loading..." : "Try Demo Account"}
          </button>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm text-blue-600">
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold text-blue-700 hover:text-blue-800"
            >
              Sign up for free
            </a>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-blue-600">
          Portfolio Project by{" "}
          <span className="font-semibold uppercase">sukhveer singh</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
