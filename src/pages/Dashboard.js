import React from "react";
import { useNavigate,Link} from "react-router-dom";
import { getUserRole, logout } from "../utils/auth";
function Dashboard(){

    const navigate=useNavigate();
    const role=getUserRole();
    const handleLogout=()=>{
        logout();
        navigate("/");
    }
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <h2>DashBoard</h2>
            <p> Welcome you are logged in as <b>{role}</b></p>
            {
                role==="ROLE_ADMIN" ?(
                    <>
                       <Link to="/admin"><button>Go to admin Page</button></Link>
                       <br></br>
                    </>
                ):(
                    <p>Standard user access</p>
                )
            }
            <button onClick={handleLogout}>Logout</button>
        
        </div>
    );
}

export default Dashboard;