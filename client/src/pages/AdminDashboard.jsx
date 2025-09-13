import { useContext, useEffect, useState } from "react";
import { CustomerContext } from "../context/CustomerContext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import chart1 from "../assets/chart1.png";
import ch from "../assets/ch.jpg";

const AdminDashboard = () => {
  const { getAllUsers, getAllCustomers, users, customers ,allLeads} = useContext(CustomerContext);
  const { user } = useContext(AuthContext);

  const [totalLeads] = useState("450+"); 
  const [revenue] = useState(200); 
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "admin") {
      getAllUsers();
      getAllCustomers();
    }
  }, [user]);

  const totalUsers = users?.length || 0;
  const totalCustomers = customers?.length || 0;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Admin Overview {user?.role === "admin" ? "(Admin)" : "(User)"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div
          className="bg-white p-6 rounded shadow active:scale-105 duration-200 cursor-pointer"
          onClick={() => navigate("/users")}
        >
          <h3 className="text-gray-600">Total Users</h3>
          <p className="text-2xl font-bold">{totalUsers}</p>
        </div>

        <div
          className="bg-white p-6 rounded shadow cursor-pointer active:scale-105 duration-200"
          onClick={() => navigate("/customers")}
        >
          <h3 className="text-gray-600">Total Customers</h3>
          <p className="text-2xl font-bold">{totalCustomers}</p>
        </div>

        <div className="bg-white p-6 rounded shadow " onClick={()=>navigate('/leads')}>
          <h3 className="text-gray-600">Total Leads</h3>
          <p className="text-2xl font-bold">{allLeads.length}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-600">Revenue</h3>
          <p className="text-2xl font-bold">${revenue.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-600 mb-4">Leads by Status</h3>
          <div className="h-64 flex items-center justify-center">
            <img
              src={chart1}
              alt="Leads Chart"
              className="object-cover h-full w-full rounded"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-600 mb-4">Revenue by Month</h3>
          <div className="h-64 flex items-center justify-center">
            <img
              src={ch}
              alt="Revenue Chart"
              className="object-cover h-full w-full rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
