import { createContext, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { AuthContext } from "./AuthContext";

export const CustomerContext = createContext();

axios.defaults.baseURL = "http://localhost:5000/api";

const CustomerContextProvider = ({ children }) => {
  const [customers, setCustomers] = useState([]);
  const { token, user } = useContext(AuthContext);
  const [users,setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  let totalCustomers;


  const getUserById = async(id)=>{
    try {
      const {data} = await axios.get(`/auth/${id}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      if(data.success){
        setCurrentUser(data.user)
      }
    } catch (error) {
      console.log("error in getUserById", error)
    }
  }


  const getAllUsers = async()=>{
    try {
        const {data} = await axios.get('/auth/')
        if(data.success){
            setUsers(data.users)
        }
    } catch (error) {
        console.log("erro in get all users ", error)
    }
  }

  const createCustomer = async (body) => {
    try {
      const { data } = await axios.post("/customers", body, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        toast.success(data.message || "Customer created successfully");
        getAllCustomers();
         totalCustomers= customers.length
      }
    } catch (error) {
      console.error("Error in createCustomer:", error);
      toast.error(error.response?.data?.message || "Failed to create customer");
    }
  };

    const getAllCustomers = async () => {
    try {
      const { data } = await axios.get('/customers/',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        setCustomers(data.customers);
      }
    } catch (error) {
      console.error("Error in getAllCustomers:", error);
      toast.error("Failed to fetch customers");
    }
  };

  const getCustomerById = async (id) => {
    try {
      const { data } = await axios.get(`/customers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data
    } catch (error) {
      console.error("Error in getCustomerById:", error);
      toast.error("Failed to fetch customer details");
    }
  };

  const updateCustomer = async (id, body) => {
    try {
      const { data } = await axios.put(`/customers/${id}`, body, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Customer updated successfully");
      getAllCustomers();
      return data;
    } catch (error) {
      console.error("Error in updateCustomer:", error);
      toast.error("Failed to update customer");
    }
  };

  const deleteCustomer = async (id) => {
    try {
      const { data } = await axios.delete(`/customers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(data.message || "Customer deleted");
      getAllCustomers();
    } catch (error) {
      console.error("Error in deleteCustomer:", error);
      toast.error("Failed to delete customer");
    }
  };

  // Leads 
  const [leads, setLeads] = useState([]);

  const createLead = async (customerId,leadData) => {
    try {
      const res = await axios.post(`/customers/${customerId}/leads`, leadData, {
        headers:{
          Authorization:`Bearer ${token}`
        }
      });
      setLeads((prev) => [res.data, ...prev]);
      toast.success("Lead created successfully");
      return res.data;
    } catch (err) {
      console.error("Error creating lead:", err);
      toast.error(err.response?.data?.message || "Failed to create lead");
    }
  };

  // ✅ Get all leads for a customer
  // const getLeads = async (customerId) => {
  //   try {
  //     const res = await axios.get(`/customers/${customerId}/leads`, { headers:{
  //         Authorization:`Bearer ${token}`
  //       } });
  //     setLeads(res.data);
  //     return res.data;
  //   } catch (err) {
  //     console.error("Error fetching leads:", err);
  //     toast.error(err.response?.data?.message || "Failed to fetch leads");
  //   }
  // };

  const getLeadById = async ( leadId) => {
    try {
      const res = await axios.get(`/customers/leads/${leadId}`, { headers:{
          Authorization:`Bearer ${token}`
        } });
      return res.data;
    } catch (err) {
      console.error("Error fetching lead:", err);
      toast.error(err.response?.data?.message || "Failed to fetch lead");
    }
  };

  const updateLead = async (leadId, updatedData) => {
    try {
      const res = await axios.put(`/customers/leads/${leadId}`, updatedData, {
        headers:{
          Authorization:`Bearer ${token}`
        }
      });
      setLeads((prev) =>
        prev.map((lead) => (lead._id === leadId ? res.data : lead))
      );
      toast.success("Lead updated successfully");
      return res.data;
    } catch (err) {
      console.error("Error updating lead:", err);
      toast.error(err.response?.data?.message || "Failed to update lead");
    }
  };

  const deleteLead = async (leadId) => {
    try {
      await axios.delete(`/customers/leads/${leadId}`, { headers:{
          Authorization:`Bearer ${token}`
        }});
      setLeads((prev) => prev.filter((lead) => lead._id !== leadId));
    } catch (err) {
      console.error("Error deleting lead:", err);
      toast.error(err.response?.data?.message || "Failed to delete lead");
    }
  };

  const [allLeads, setAllLeads] = useState([])

  const getAllLeads =async ()=>{
    try {
      const {data} = await axios.get('/customers/allLeads', {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
      )
      if(data.success){
setAllLeads(data.leads)
      }
    } catch (error) {
      console.log(error)
    }
  }


  const value = {
    customers,
    leads,
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer,
    users,
    currentUser,
    getAllUsers,
     getLeadById,
    //  getLeads,
     updateLead,
     deleteLead,
     createLead,
     getUserById,
     getAllLeads,
     allLeads
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
};

export default CustomerContextProvider;
