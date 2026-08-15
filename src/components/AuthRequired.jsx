import { useState } from "react"
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"

 export default function AuthRequired(){ 
   // const [isLoggedIn, setIsloggedIn] =useState(localStorage.getItem('loggedin') )
    const isLoggedIn =localStorage.getItem('loggedin') 
     const location=useLocation()
       
     
     if(!isLoggedIn){  
        return (
        <Navigate to="/login" 
        state={{
         message:'You must login first',
         from: location.pathname
      }}
       replace   />)
     }
          
     return <Outlet  />
 }