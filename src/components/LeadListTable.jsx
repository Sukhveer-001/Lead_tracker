import React, { useContext, useState } from "react";
import { LeadDataContext } from "../contexts/LeadContextProvider";
import StatusDropdown from "./StatusDropdown";
import Header from "./Header";
import { Search, Trash2 } from "lucide-react";

const LeadListTable = () => {
  const { leadData, setLeadData, setDataToStorage } = useContext(LeadDataContext);
  
  const filterOptions = ["All", "New", "Contacted", "Interested", "Closed"];
  const rowOptions = ["New", "Contacted", "Interested", "Closed"];
  
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleStatusUpdate = (idx, newStatus) => {
    const updated = [...leadData];
    updated[idx].status = newStatus;
    setLeadData(updated);
    setDataToStorage(updated);
  };

  const handleDelete = (idx) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      const updated = leadData.filter((_, i) => i !== idx);
      setLeadData(updated);
      setDataToStorage(updated);
    }
  };

  // Filter leads based on status and search query
  const filteredLeads = leadData.filter((lead) => {
    const matchesStatus = filterStatus === "All" || lead.status === filterStatus;
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone_number.includes(searchQuery) ||
      lead.services.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6 border border-blue-200">
        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
          Lead Management System
        </h2>

        {/* FILTERS */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          {/* Search Input */}
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              placeholder="Search by name, phone, or service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 rounded-xl border border-blue-300 bg-white w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* Status Filter */}
          <div className="w-full md:w-48">
            <StatusDropdown
              value={filterStatus}
              onChange={setFilterStatus}
              options={filterOptions}
            />
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 text-sm text-blue-600">
          Showing {filteredLeads.length} of {leadData.length} leads
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-blue-700 bg-blue-100 border border-blue-200">
                <th className="p-4">Name</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Service</th>
                <th className="p-4">Budget</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-blue-500">
                    No leads found matching your filters
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, idx) => {
                  // Get original index in leadData array for proper updates
                  const originalIdx = leadData.indexOf(lead);
                  
                  return (
                    <tr
                      key={originalIdx}
                      className="border-b border-blue-100 hover:bg-blue-50 transition"
                    >
                      <td className="p-4 font-medium">{lead.name}</td>
                      <td className="p-4">{lead.phone_number}</td>
                      <td className="p-4">{lead.services}</td>
                      <td className="p-4 font-semibold">₹{lead.budget.toLocaleString()}</td>
                      <td className="p-4">
                        <div className="w-40">
                          <StatusDropdown
                            value={lead.status}
                            onChange={(val) => handleStatusUpdate(originalIdx, val)}
                            options={rowOptions}
                          />
                        </div>
                      </td>
                      <td className="p-4">
                        <button 
                          onClick={() => handleDelete(originalIdx)}
                          className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          </div>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden flex flex-col gap-4 mt-4">
          {filteredLeads.length === 0 ? (
            <div className="p-8 text-center text-blue-500 bg-blue-50 rounded-xl">
              No leads found matching your filters
            </div>
          ) : (
            filteredLeads.map((lead, idx) => {
             
              const originalIdx = leadData.indexOf(lead);
              
              return (
                <div
                  key={originalIdx}
                  className="bg-white border border-blue-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-blue-700 font-semibold text-lg">{lead.name}</span>
                    <div className="w-32">
                      <StatusDropdown
                        value={lead.status}
                        onChange={(val) => handleStatusUpdate(originalIdx, val)}
                        options={rowOptions}
                      />
                    </div>
                  </div>

                  <div className="text-sm text-blue-700/80 mb-3 space-y-1">
                    <p>
                      <strong>Phone:</strong> {lead.phone_number}
                    </p>
                    <p>
                      <strong>Service:</strong> {lead.services}
                    </p>
                    <p>
                      <strong>Budget:</strong> ₹{lead.budget.toLocaleString()}
                    </p>
                  </div>

                  <button 
                    onClick={() => handleDelete(originalIdx)}
                    className="w-full px-3 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Lead
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
      </div>
    </>
  );
};

export default LeadListTable;