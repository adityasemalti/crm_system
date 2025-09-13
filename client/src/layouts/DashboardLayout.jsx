import { Link } from "react-router-dom";
import UserDashboard from "../pages/UserDashboard";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import AdminDashboard from "../pages/AdminDashboard";
import { LogOut, Users, BarChart3, Briefcase, LayoutDashboard, ClipboardList } from "lucide-react";

const DashboardLayout = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white flex flex-col shadow-xl">
        {/* Logo */}
        <div className="p-4 text-2xl font-bold border-b border-blue-500 tracking-wide">
          MiniCRM
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link
            to="/customers"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <Users size={18} />
            Customers
          </Link>
          <Link
            to="#"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <Briefcase size={18} />
            Deals
          </Link>
          <Link
            to="#"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <ClipboardList size={18} />
            Tasks
          </Link>
          <Link
            to="#"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <BarChart3 size={18} />
            Reports
          </Link>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-blue-500">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-700">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 font-medium">
              Welcome, {user?.name || "Admin"}
            </span>
            <img
              src="https://i.pravatar.cc/40"
              alt="user"
              className="w-10 h-10 rounded-full border-2 border-blue-500"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {user?.role === "admin" ? <AdminDashboard /> : <UserDashboard />}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
