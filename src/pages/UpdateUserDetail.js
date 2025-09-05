import { useNavigate, useParams } from "react-router-dom";
import { getToken } from "../utils/auth";
import { useEffect, useState } from "react";
import axios from "axios";
import "../update.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




function UpdateUserDetail(){
    const {id}=useParams();
    const navigate=useNavigate();

    const token=getToken();

    
        const [name,setName]=useState("");
        const [email,setEmail]=useState("");
        const  [username,setUsername]=useState("");
        const [role,setRole]=useState("");
        const [password,setPassword]=useState("");

        const handleChange1=(event)=>{
        setName(event.target.value);
      }
      const handleChange2=(event)=>{
        setEmail(event.target.value);
     }

     const handleChange3=(event)=>{
        setUsername(event.target.value);
     }
     
      const handleChange5=(event)=>{
        setRole(event.target.value);
      }
      const handleCancel=()=>navigate("/user-dashboard");


       useEffect(()=>{
            const fetchUser=async ()=>{
                try{
                    const res=await axios.get(`http://localhost:9099/api/users/me`,
                        {headers:{Authorization:`Bearer ${token}`}}
                    );
                    console.log(res.data);
                    setName(res.data.name);
                    setEmail(res.data.email);
                    setUsername(res.data.username);
                    setRole(res.data.role);
                }
                catch(error){
                     toast.error("Failed to load user details");
                }
            };
            fetchUser();
        },[id,token]);

        const handleUpdate=async (e)=>{
            e.preventDefault();
            try{
                const res= await axios.put(`http://localhost:9099/api/users/${id}`,
                    {name,email,username,role,password},
                    {headers:{Authorization: `Bearer ${token}`}}
                );
                if(res.status===200){
                 toast.success("User updated successfully!");
                   setTimeout(() => navigate("/user-dashboard"), 3000);
                }
            }
            catch(err){
                  toast.error("Failed to update user");
            }
        }


        return(
              <div>
            <h2>Update Your Data</h2>
        <div className="newCal">
        <form onSubmit={handleUpdate}>
        <div className="inputValue"><label>name:</label><input type="text" className="inputBox"  value={name} onChange={handleChange1}/></div>
        <div className="inputValue"><label>email:</label><input type="email" className="inputBox"  value={email} onChange={handleChange2}/></div>
        <div className="inputValue"><label>username:</label><input type="text" className="inputBox"  value={username} onChange={handleChange3}/></div>
        <div className="inputValue"><label>Password:</label> <input type="password" className="inputBox" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Leave blank to keep current password"/></div>
        <div className="inputValue"><label>role:</label><input type="text" className="inputBox"  value={role} onChange={handleChange5}/></div>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
            <button className="button" type="submit">Update</button>
            <button className="button" type="button" onClick={handleCancel}>Cancel</button>
        </div>
        </form>
       <ToastContainer position="top-center" autoClose={1500} />
        </div>
     </div> 
        );


}

export default UpdateUserDetail;