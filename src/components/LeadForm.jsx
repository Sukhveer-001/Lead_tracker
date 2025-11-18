import React, { useContext, useState } from "react";
import { LeadDataContext } from "../contexts/LeadContextProvider";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import { Save } from "lucide-react";

const LeadForm = () => {
  const { leadData, setLeadData, setDataToStorage } = useContext(LeadDataContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone_number: "",
    services: "",
    budget: "",
    status: "New"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add new lead to the list
    const newLead = {
      ...formData,
      budget: Number(formData.budget)
    };
    
    const updatedLeads = [...leadData, newLead];
    setLeadData(updatedLeads);
    setDataToStorage(updatedLeads);

    // Reset form
    setFormData({
      name: "",
      phone_number: "",
      services: "",
      budget: "",
      status: "New"
    });

    // Show success message and redirect
    alert("Lead added successfully!");
    navigate("/leadlist");
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 border border-blue-200">
          <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
            Add New Lead
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter lead name"
                className="w-full px-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                required
                placeholder="Enter phone number"
                className="w-full px-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Services */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Service Required *
              </label>
              <input
                type="text"
                name="services"
                value={formData.services}
                onChange={handleChange}
                required
                placeholder="e.g., Web Development, SEO, Marketing"
                className="w-full px-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Budget (₹) *
              </label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
                min="0"
                placeholder="Enter budget amount"
                className="w-full px-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-lg"
              >
                <Save className="w-5 h-5" />
                Save Lead
              </button>
              <button
                type="button"
                onClick={() => navigate("/leadlist")}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default LeadForm;