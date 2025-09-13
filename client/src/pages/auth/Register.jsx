import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import img from '../../assets/img.jpg';

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white p-10">
        <h2 className="text-3xl font-bold mb-2">REGISTER</h2>
        <p className="text-gray-500 mb-6 text-center">
          Create your account to get started
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition mt-4"
          >
            Register Now
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500">Register with Others</p>
        <div className="flex flex-col space-y-3 mt-3 w-full max-w-sm">
          <button className="flex items-center justify-center gap-2 border p-2 rounded-lg hover:bg-gray-100 transition">
            <FcGoogle size={20} /> Register with Google
          </button>
          <button className="flex items-center justify-center gap-2 border p-2 rounded-lg hover:bg-gray-100 transition">
            <FaFacebookF size={18} className="text-blue-600" /> Register with Facebook
          </button>
        </div>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-purple-600 hover:underline">
            Login
          </a>
        </p>
      </div>

      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-400 to-purple-600 justify-center items-center relative">
        <div className="w-3/4">
          <img
            src={img}
            alt="Register Illustration"
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
