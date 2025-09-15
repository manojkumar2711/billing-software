import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute =({children})=>{
    const userinfo = JSON.parse( localStorage.getItem('userinfo')) || [];
        const status = userinfo?.status;
        console.log(status);
        return status == "true" ? children : <Navigate to="/login" /> ;
       
}

export default PrivateRoute;