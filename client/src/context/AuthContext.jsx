import { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
export const AuthContext = createContext();

axios.defaults.baseURL = "http://localhost:5000/api";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"))

    const checkAuth = async()=>{
        try {
            const {data} = await axios.get('/auth/check')
            if(data.success){
                setUser(data.user)
            }
        } catch (error) {
            console.log("error check auth context", error)
        }
    }

    const login = async (body) => {
        try {
            const { data } = await axios.post("/auth/login", body, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (data.success) {
                setUser(data.user);
                setToken(data.token)
                axios.defaults.headers.common['token'] = data.token
                localStorage.setItem("token", data.token);
                toast.success(data.message)
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log("error in login context", error);
        }
    };

    const register = async (body) => {
        try {
            const { data } = await axios.post("/auth/register", body, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (data.success) {
                setUser(data.user);
                setToken(data.token)
                axios.defaults.headers.common['token']= data.token
                localStorage.setItem("token",data.token)
                toast.success(data.message)
            }else{
                toast.error(data.message)
                toast.error(error.response?.data?.message || "Something went wrong");
            }
        } catch (error) {
            console.log("error in register context", error);
             toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
    };

    

    
    useEffect(()=>{
        if(!user && token){
            axios.defaults.headers.common["token"] = token
        }
        checkAuth()
    },[])


    const value = { user, login, register, logout,token };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;
