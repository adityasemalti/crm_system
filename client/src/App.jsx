import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Customers from "./pages/Customers";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import {Toaster} from 'react-hot-toast'
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import CustomerDetail from "./pages/CustomerDetail";
import UserDetails from "./pages/UserDetails";
import UserPage from "./pages/UserPage";
import Leads from "./pages/Leads";


function App() {
  const {user} = useContext(AuthContext)
  return (
    <BrowserRouter>
    <Toaster/>
      <Routes>
        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard */}
       
          <Route path="/" element={user? <DashboardLayout />: <Login/>} />
          <Route path="/customers" element={user? <Customers/>: <Login/>} />
          <Route path="/customers/:id" element={user? <CustomerDetail/>: <Login/>} />
          <Route path="/users" element={user? <UserDetails/>: <Login/>} />
          <Route path="/users/:id" element={user? <UserPage/>: <Login/>} />
          <Route path="/leads" element={user? <Leads/>: <Login/>} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
