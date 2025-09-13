import React, { useContext, useEffect, useState } from "react";
import { CustomerContext } from "../context/CustomerContext";

const Leads = () => {
  const { allLeads, getAllLeads } = useContext(CustomerContext);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getAllLeads();
  }, []);

  // Filtered leads
  const filteredLeads =
    filter === "All"
      ? allLeads
      : allLeads.filter((lead) => lead.status === filter);

  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-bold">Leads</h3>

        {/* Filter Dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="All">All</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>
      </div>

      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Value</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => (
              <tr key={lead._id} className="hover:bg-gray-50">
                <td className="p-2 border font-medium">{lead.title}</td>
                <td className="p-2 border">{lead.description || "—"}</td>
                <td className="p-2 border">
                  <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded">
                    {lead.status}
                  </span>
                </td>
                <td className="p-2 border">₹{lead.value}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="p-4 border text-center text-gray-500"
              >
                No leads found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Leads;
