
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken, logout } from "../utils/auth"; // import logout
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UserDashboard() {
  const navigate = useNavigate();
  const token = getToken();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.get("http://localhost:9099/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load user details");
      }
    };
    fetchUserData();
  }, [token]);

  const handleUpdate = () => {
    navigate(`/update-user-details/${userData.id}`); 
  };


  const handleLogout = () => {
    logout();          
    navigate("/");     
  };

  if (!userData) return <p>Loading...</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>User Dashboard</h2>
      <p>Welcome, <b>{userData.username}</b></p>
      <div style={{ marginTop: "20px" }}>
        <p><b>Name:</b> {userData.name}</p>
        <p><b>UserName:</b> {userData.username}</p>
        <p><b>Email:</b> {userData.email}</p>
        <p><b>Role:</b> {userData.role}</p>
        <button onClick={handleUpdate}>Update My Details</button>
        <button onClick={handleLogout} style={{ marginLeft: "10px" }}>Logout</button>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default UserDashboard;
