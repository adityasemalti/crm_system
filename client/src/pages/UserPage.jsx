import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CustomerContext } from "../context/CustomerContext";
import {
  User,
  Mail,
  Shield,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";

const UserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getUserById,
    currentUser,
    customers,
    getAllCustomers,
    deleteCustomer,
  } = useContext(CustomerContext);

  useEffect(() => {
    getUserById(id);
    getAllCustomers();
  }, [id]);

  const filteredCustomers = customers.filter(
    (c) => c.ownerId?._id.toString() === id
  );

  if (!currentUser) {
    return <p className="p-6 text-gray-500">Loading...</p>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <User className="text-blue-600" size={36} />
          <h2 className="text-2xl font-bold text-gray-800">
            {currentUser.name}
          </h2>
        </div>
        <div className="space-y-2 text-gray-700">
          <p className="flex items-center gap-2">
            <Mail size={18} className="text-gray-500" />
            <span className="font-medium">Email:</span>{" "}
            {currentUser.email || "—"}
          </p>
          <p className="flex items-center gap-2">
            <Shield size={18} className="text-gray-500" />
            <span className="font-medium">Role:</span>{" "}
            <span
              className={`px-2 py-1 text-xs rounded-full ${
                currentUser.role === "admin"
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {currentUser.role || "—"}
            </span>
          </p>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <h3 className="text-lg font-bold text-gray-800 p-4 border-b">
          Customers
        </h3>
        <table className="w-full border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left text-sm font-semibold text-gray-700 border-b">
                Name
              </th>
              <th className="p-4 text-left text-sm font-semibold text-gray-700 border-b">
                Email
              </th>
              <th className="p-4 text-left text-sm font-semibold text-gray-700 border-b">
                Phone
              </th>
              <th className="p-4 text-left text-sm font-semibold text-gray-700 border-b">
                Company
              </th>
              <th className="p-4 text-center text-sm font-semibold text-gray-700 border-b">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers && filteredCustomers.length > 0 ? (
              filteredCustomers.map((c) => (
                <tr
                  key={c._id}
                  className="hover:bg-gray-50 transition border-b"
                >
                  <td className="p-4 font-medium text-gray-800">{c.name}</td>
                  <td className="p-4 text-gray-600">{c.email || "—"}</td>
                  <td className="p-4 text-gray-600">{c.phone || "—"}</td>
                  <td className="p-4 text-gray-600">{c.company || "—"}</td>
                  <td className="p-4 flex justify-center gap-3">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => navigate(`/customers/edit/${c._id}`)}
                    >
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
    </div>
  );
};

export default UserPage;
