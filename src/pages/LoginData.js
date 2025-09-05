import { useState } from "react";
import "../login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getUserRole, saveToken } from "../utils/auth";




function LoginData(){


    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");

    const navigate= useNavigate();

    const handleChange=(event)=>{
        setUsername(event.target.value);
    }
    const handleChange2=(event)=>{
        setPassword(event.target.value);
    }

    const handleLogin= async(e)=>{
        e.preventDefault();
        try{
            const res= await axios.post("http://localhost:9099/auth/login",{
                username,
                password,
            });
            saveToken(res.data.token);
            const role=getUserRole();
            if(role==="ROLE_ADMIN"){
            navigate("/dashboard");
            }
            else{
                    navigate("/user-dashboard");
            }

        }
        catch(err){
            console.error(err);
            alert("Login Failed! Check your Username OR Password")
        }
    }

    return(
        <div>
            <h2>Login</h2>
        <div className="newCal">
        <form onSubmit={handleLogin}>
        <div class="inputValue"><label>Username:</label><input type="text" className="inputBox"  value={username} onChange={handleChange}/></div>
        <div class="inputValue"><label>password:</label><input type="password" className="inputBox"  value={password} onChange={handleChange2}/></div>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
            <button className="button" type="submit">login</button>
        </div>
        </form>
        </div>
     </div> 
    );
}

export default LoginData;