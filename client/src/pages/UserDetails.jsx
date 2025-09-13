import React, { useContext, useEffect } from "react";
import { CustomerContext } from "../context/CustomerContext";
import { Link } from "react-router-dom";
import { Users, Eye } from "lucide-react";

const UserDetails = () => {
  const { getAllUsers, users } = useContext(CustomerContext);

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Users className="text-blue-600" size={28} />
        <h2 className="text-3xl font-bold text-gray-800">Users</h2>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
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
                Role
              </th>
              <th className="p-4 text-center text-sm font-semibold text-gray-700 border-b">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {users && users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-50 transition border-b"
                >
                  <td className="p-4 font-medium text-gray-800">{user.name}</td>
                  <td className="p-4 text-gray-600">{user.email}</td>
                  <td className="p-4 capitalize">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        user.role === "admin"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      to={`/users/${user._id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                    >
                      <Eye size={16} />
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="p-6 text-center text-gray-500 italic"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDetails;
