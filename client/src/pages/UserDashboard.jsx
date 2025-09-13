import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CustomerContext } from "../context/CustomerContext";
import { AuthContext } from "../context/AuthContext";

const UserDashboard = () => {
  const { getAllCustomers, getAllUsers, users, customers, getAllLeads, allLeads } = useContext(CustomerContext);
  const { user } = useContext(AuthContext);

  const [totalLeads] = useState("200+"); 
  const [revenue] = useState(45); 
  const navigate = useNavigate();

  const myCustomers = customers.filter(
    (c) => c?.ownerId?._id?.toString() === user?._id?.toString()
  );

  useEffect(() => {
    getAllUsers();
    getAllCustomers();
    getAllLeads()
  }, []);


  const totalUsers = users?.length || 0;
  const totalCustomers = myCustomers?.length || 0;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Admin Overview {user?.role === "admin" ? "(Admin)" : "(User)"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded shadow active:scale-105 duration-200 cursor-pointer">
          <h3 className="text-gray-600">Total Users</h3>
          <p className="text-2xl font-bold">{totalUsers}</p>
        </div>

        <div
          className="bg-white p-6 rounded shadow cursor-pointer active:scale-105 duration-200"
          onClick={() => navigate("/customers")}
        >
          <h3 className="text-gray-600">My Customers</h3>
          <p className="text-2xl font-bold">{myCustomers.length}</p>
        </div>

        {user?.role === "admin" && (
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600">Total Customers</h3>
            <p className="text-2xl font-bold">{totalCustomers}</p>
          </div>
        )}

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-600">Total Leads</h3>
          <p className="text-2xl font-bold">{allLeads.length}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-600">Revenue</h3>
          <p className="text-2xl font-bold">${revenue.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
