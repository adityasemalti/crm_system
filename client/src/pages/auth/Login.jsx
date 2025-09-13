import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import img from '../../assets/img.jpg'

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      console.log("Login error:", err);
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white p-10">
        <h2 className="text-3xl font-bold mb-2">LOGIN</h2>
        <p className="text-gray-500 mb-6 text-center">
          How to i get started lorem ipsum dolor at?
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Username"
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
          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition"
          >
            Login Now
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500">Login with Others</p>
        <div className="flex flex-col space-y-3 mt-3 w-full max-w-sm">
          <button className="flex items-center justify-center gap-2 border p-2 rounded-lg hover:bg-gray-100 transition">
            <FcGoogle size={20} /> Login with Google
          </button>
          <button className="flex items-center justify-center gap-2 border p-2 rounded-lg hover:bg-gray-100 transition">
            <FaFacebookF size={18} className="text-blue-600" /> Login with Facebook
          </button>
        </div>

        <p className="mt-4 text-center text-gray-600">
          Don't have an account?{" "}
          <a href="/register" className="text-purple-600 hover:underline">
            Register
          </a>
        </p>
      </div>

      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-400 to-purple-600 justify-center items-center relative">
        <div className="w-3/4">
          <img
            src={img} 
            alt="Login Illustration"
            className="rounded-lg"
          />
        </div>
      </div>

    </div>
  );
};

export default Login;
