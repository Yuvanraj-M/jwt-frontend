import { useState } from "react";
import "../user.css";
import { useNavigate } from "react-router-dom";
import { getToken } from "../utils/auth";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



function CreateUserPage(){

    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const  [username,setUsername]=useState("");
    const  [password,setPassword]=useState("");
    const [role,setRole]=useState("");

    const navigate=useNavigate();
    const token=getToken();

       const handleChange1=(event)=>{
        setName(event.target.value);
    }
    const handleChange2=(event)=>{
        setEmail(event.target.value);
    }

    const handleChange3=(event)=>{
        setUsername(event.target.value);
    }
     const handleChange4=(event)=>{
        setPassword(event.target.value);
    }
     const handleChange5=(event)=>{
        setRole(event.target.value);
    }
    const handleCancel=()=>navigate("/admin");

    const handleSubmit=async (e)=>{
           e.preventDefault();
          try{
           const res= await axios.post("http://localhost:9099/api/users",
            {name,email,username,password,role},
            { headers:{Authorization: `Bearer ${token}`}}
           );
           if(res.status===200 || res.status===201){
             toast.success("User added successfully!");
             setTimeout(()=>navigate("/admin"),1500);
           }
        }
        catch(error){
            console.error(" Error while creating user");
             toast.error("Failed to Add user");
        }
    }

    return(
          <div>
            <h2>ADD USER</h2>
        <div className="newCal">
        <form onSubmit={handleSubmit}>
        <div className="inputValue"><label>name:</label><input type="text" className="inputBox"  value={name} onChange={handleChange1}/></div>
        <div className="inputValue"><label>email:</label><input type="email" className="inputBox"  value={email} onChange={handleChange2}/></div>
        <div className="inputValue"><label>username:</label><input type="text" className="inputBox"  value={username} onChange={handleChange3}/></div>
        <div className="inputValue"><label>password:</label><input type="password" className="inputBox"  value={password} onChange={handleChange4}/></div>
        <div className="inputValue"><label>role:</label><input type="text" className="inputBox"  value={role} onChange={handleChange5}/></div>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
            <button className="button" type="submit">Submit</button>
            <button className="button" type="button" onClick={handleCancel}>Cancel</button>
        </div>
        </form>
          <ToastContainer position="top-center" autoClose={1500} />
        </div>
     </div> 
    );
}

export default CreateUserPage;