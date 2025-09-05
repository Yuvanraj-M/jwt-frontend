import { jwtDecode } from "jwt-decode";

export const  saveToken=(token)=>localStorage.setItem("token",token);

export const getToken=()=>localStorage.getItem("token");

export const logout=()=> localStorage.removeItem("token");



export const getUserRole=()=>{
    const token=getToken();

    if(!token){
        return null;
    }
    try{
        const payload=jwtDecode(token);

        return payload.roles?payload.roles[0]:null;
    }
    catch(e){
        return null;
    }
};