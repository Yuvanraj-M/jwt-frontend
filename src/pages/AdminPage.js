import React,{useEffect,useState} from "react";

import { useNavigate } from "react-router-dom";
import { getToken, logout } from "../utils/auth";
import axios from "axios";
import "../AdminStyle.css";







function AdminPage(){

    const[users,setUsers]=useState([]);
   

    const navigate=useNavigate();
    const token=getToken();



    useEffect(()=>{
        fetchUsers();
    },[]);

    const fetchUsers=async ()=>{
        try{
            const res= await axios.get("http://localhost:9099/api/users",{
                headers: {Authorization :`Bearer ${token}`},
            });
            setUsers(res.data);
        }
        catch(err){
            console.log("Error fetching users",err);
        }
    };
    const handleDelete = async (id) => {
     if (!window.confirm("Are you sure?")) return;
      try {
        const res = await axios.delete(`http://localhost:9099/api/users/${id}`, {
       headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 200 || res.status === 204) {
      fetchUsers();
    }
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

    const handleCreateUser=()=>navigate("/create-user");

    const handleUpdateValue=(id)=>navigate(`/update-user/${id}`);
     const handleLogout = () => { logout(); navigate("/"); };


    return(
        <div>
          <h2>ADMIN PAGE</h2>
          <button onClick={handleCreateUser}>Create New User</button>
          <button onClick={handleLogout}>Logout</button>
          <table>
          <thead>
            <tr>
            <th>S.NO</th>
            <th>Name</th>
            <th>UserName</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              users.map((emp,index)=>(
                <tr key={emp.id}>
                  <td>{index+1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.username}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                  <td>
                    <button onClick={()=>handleUpdateValue(emp.id)}>Update</button>
                    <button onClick={()=>handleDelete(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
        </div>
    );

}

export default AdminPage;