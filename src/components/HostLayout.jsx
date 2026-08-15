import { NavLink, Outlet } from "react-router-dom";

export default function HostLayout(){

      const styleActive={
               borderBottom:'2px solid #222',
               paddingBottom:'1px',
               display:'block',
               opacity:'.5', 
      }
     return (
         <div className="host-layout"> 

                <div className="nav-host"> 
                     <NavLink
                         style={({isActive})=>isActive?styleActive:null}
                     to={'.'}>Dashboard</NavLink>
                     <NavLink
                         style={({isActive})=>isActive?styleActive:null}
                     to={'income'}>Income</NavLink>
                     <NavLink
                         style={({isActive})=>isActive?styleActive:null}
                     to={'vans'}>Vans</NavLink>
                     <NavLink
                         style={({isActive})=>isActive?styleActive:null}
                     to={'reviews'}>Reviews</NavLink>
                </div>
               <Outlet />
         </div>
     )
}