import { useContext, useEffect, useState } from "react";
import { CustomerContext } from "../context/CustomerContext";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Plus, X, Edit, Trash2, Eye, Users } from "lucide-react";

const Customers = () => {
  const { customers, createCustomer, getAllCustomers, deleteCustomer } =
    useContext(CustomerContext);
  const [showForm, setShowForm] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // form 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const dataToShow =
    user?.role === "user"
      ? customers.filter((c) => c.ownerId?._id === user._id)
      : customers;

  useEffect(() => {
    if (user) {
      getAllCustomers();
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createCustomer(formData);
    setFormData({ name: "", email: "", phone: "", company: "" });
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <Users className="text-blue-600" size={28} />
          <h2 className="text-3xl font-bold text-gray-800">Customers</h2>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 border-b font-semibold text-gray-700">Name</th>
              <th className="p-4 border-b font-semibold text-gray-700">Email</th>
              <th className="p-4 border-b font-semibold text-gray-700">Phone</th>
              <th className="p-4 border-b font-semibold text-gray-700">Company</th>
              <th className="p-4 border-b font-semibold text-gray-700 text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {dataToShow && dataToShow.length > 0 ? (
              dataToShow.map((c) => (
                <tr
                  key={c._id}
                  className="hover:bg-gray-50 transition border-b"
                >
                  <td className="p-4 font-medium text-gray-800">{c.name}</td>
                  <td className="p-4 text-gray-600">{c.email || "—"}</td>
                  <td className="p-4 text-gray-600">{c.phone || "—"}</td>
                  <td className="p-4 text-gray-600">{c.company || "—"}</td>
                  <td className="p-4 flex justify-center gap-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Edit size={18} />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800"
                      onClick={() => deleteCustomer(c._id)}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className="text-gray-600 hover:text-gray-800"
                      onClick={() => navigate(`/customers/${c._id}`)}
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-6 text-center text-gray-500 italic"
                >
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Add Customer</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={formData.company}
                onChange={handleChange}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
