import React, { useContext, useState } from "react";
import { AuthLoginContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, User, Plus, List, Menu, X } from "lucide-react";

const Header = () => {
  const { user, logout } = useContext(AuthLoginContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
      setIsMobileMenuOpen(false);
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md border-b border-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-blue-900">Lead Tracker</h1>
              <p className="text-xs text-blue-600 hidden sm:block">CRM Dashboard</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {/* Navigation Buttons */}
            <button
              onClick={() => navigate("/leadlist")}
              className="flex items-center gap-2 px-3 py-2 text-blue-700 hover:bg-blue-50 rounded-lg transition"
            >
              <List className="w-4 h-4" />
              <span>Lead List</span>
            </button>
            <button
              onClick={() => navigate("/leadform")}
              className="flex items-center gap-2 px-3 py-2 text-blue-700 hover:bg-blue-50 rounded-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Lead</span>
            </button>

            {/* User Info */}
            <div className="text-right pl-2 border-l border-blue-200">
              <p className="text-sm font-semibold text-blue-900">{user?.name}</p>
              <p className="text-xs text-blue-600">{user?.role}</p>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition border border-red-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 text-blue-700 hover:bg-blue-50 rounded-lg transition"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-blue-200 py-4 space-y-2">
            {/* User Info */}
            <div className="px-4 py-3 bg-blue-50 rounded-lg mb-2">
              <p className="text-sm font-semibold text-blue-900">{user?.name}</p>
              <p className="text-xs text-blue-600">{user?.role}</p>
            </div>

            {/* Navigation Links */}
            <button
              onClick={() => handleNavigation("/leadlist")}
              className="w-full flex items-center gap-3 px-4 py-3 text-blue-700 hover:bg-blue-50 rounded-lg transition text-left"
            >
              <List className="w-5 h-5" />
              <span className="font-medium">Lead List</span>
            </button>

            <button
              onClick={() => handleNavigation("/leadform")}
              className="w-full flex items-center gap-3 px-4 py-3 text-blue-700 hover:bg-blue-50 rounded-lg transition text-left"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Add Lead</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition border border-red-200"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;