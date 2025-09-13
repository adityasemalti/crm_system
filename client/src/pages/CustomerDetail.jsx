import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CustomerContext } from "../context/CustomerContext";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";

const CustomerDetail = () => {
  const { id } = useParams(); 
  const { getCustomerById,updateLead,deleteLead } = useContext(CustomerContext);
  const { token, user } = useContext(AuthContext);

  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [leads, setLeads] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "New",
    value: "",
  });

  const [editingLeadId, setEditingLeadId] = useState(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const data = await getCustomerById(id);
        if (data) {
          setCurrentCustomer(data.customer);
          setLeads(data.leads);
        }
      } catch (error) {
        console.error("Error fetching customer:", error);
        toast.error("Failed to fetch customer details");
      }
    };

    fetchCustomer();
  }, [id, token, getCustomerById]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`/customers/${id}/leads`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      setLeads((prev) => [...prev, res.data]);
      setShowForm(false);
      setFormData({ title: "", description: "", status: "New", value: "" });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create lead");
    }
  };

  const handleDelete = async (leadId) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    try {
      await deleteLead(leadId)
      setLeads((prev) => prev.filter((l) => l._id !== leadId));
      toast.success("Lead deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete lead");
    }
  };

  const startEdit = (lead) => {
    setEditingLeadId(lead._id);
    setFormData({
      title: lead.title,
      description: lead.description,
      status: lead.status,
      value: lead.value,
    });
  };

 const handleUpdate = async (e) => {
  e.preventDefault();
  try {
    const updated = await updateLead(editingLeadId, formData); 
    setLeads((prev) =>
      prev.map((l) => (l._id === editingLeadId ? updated : l))
    );
    setEditingLeadId(null);
    setFormData({ title: "", description: "", status: "New", value: "" });
    toast.success("Lead updated successfully");
  } catch (err) {
    console.error(err);
    toast.error("Failed to update lead");
  }
};

console.log(currentCustomer)

  if (!currentCustomer) {
    return <p className="p-6 text-gray-500">Loading...</p>;
  }

  return (
    <div className="p-6">
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-2xl font-bold mb-3">{currentCustomer.name}</h2>
        <p>
          <span className="font-semibold">Email:</span>{" "}
          {currentCustomer.email || "—"}
        </p>
        <p>
          <span className="font-semibold">Phone:</span>{" "}
          {currentCustomer.phone || "—"}
        </p>
        <p>
          <span className="font-semibold">Company:</span>{" "}
          {currentCustomer.company || "—"}
        </p>
        <p>
          <span className="font-semibold">Owner:</span>{" "}
          {currentCustomer.ownerId?.name + ` ${currentCustomer.ownerId?._id === user._id ? "(you)":""}` || "—"}
        </p>
      </div>

      <div className="bg-white shadow rounded p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xl font-bold">Leads</h3>
          <button
            onClick={() => {
              setShowForm((prev) => !prev);
              setEditingLeadId(null); 
            }}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "+ Add Lead"}
          </button>
        </div>

        {(showForm || editingLeadId) && (
          <form
            onSubmit={editingLeadId ? handleUpdate : handleSubmit}
            className="mb-6 space-y-3 bg-gray-50 p-4 rounded"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="2"
                className="w-full border px-3 py-2 rounded"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Value</label>
              <input
                type="number"
                name="value"
                value={formData.value}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {editingLeadId ? "Update Lead" : "Save Lead"}
            </button>
          </form>
        )}

        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Value</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead._id} className="hover:bg-gray-50">
                  <td className="p-2 border font-medium">{lead.title}</td>
                  <td className="p-2 border">{lead.description || "—"}</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded">
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-2 border">₹{lead.value}</td>
                  <td className="p-2 border flex gap-2">
                    <button
                      onClick={() => startEdit(lead)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(lead._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-4 border text-center text-gray-500"
                >
                  No leads assigned to this customer.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerDetail;
