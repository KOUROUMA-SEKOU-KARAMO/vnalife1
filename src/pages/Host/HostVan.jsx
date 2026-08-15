import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
 

export default function HostVan({van,params}){
     
 
     return (
         <li className="item">  
             <NavLink  to={van.id}
             style={{textDecoration:'none!important', boder:'none!important'} } 
             >
                <img src={van.imageUrl} alt="Listed van" />
                <div className="body">
                    <h2>{van.name}</h2>
                    <div>${van.price}/day</div>
                </div>
            </NavLink>
         </li>
     )
}