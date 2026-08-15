 
import { useEffect, useState } from "react"
import { NavLink, useLocation, useParams } from "react-router-dom"
import CardVan from "../../components/CardVan"
import { getVan } from "../../api"
export default function VanDetail(){
   
    const [van, setCurrentVan]=useState({})
    const currentVandId=useParams() 

    const location=useLocation()
 

     useEffect(()=>{
  
         async function van(){

             try {
                 const van =await getVan(currentVandId.id) 
                 setCurrentVan(van)
                
             } catch (error) {
                 console.error(error.message)
             }
         }
          
         van()
     },[])
 
     
     return (
         <main className="van-detail">
                <NavLink end relative="path"  to={`..${location.state?.search}`} className="btn-back-vans">
                      Back to {location.state?.type?location.state?.type:'all'} vans 
                </NavLink>

            <div className="card-van">
             <div className="card-header"> 
                 <img src={van.imageUrl} alt="image  " />  
             </div>
           <div className="card-body">
            <button  className={`btn type-${van.type}  btn-detail`}>{van.type}</button>
                    <h1 className="left">
                        {van.name}
                    </h1>
                    <div className="right"> 
                        <span className="price" > <strong>${van.price}</strong> /day </span> 
                    </div>
                    <p>{van.description}</p>

           </div>

           <div className="card-footer">
                
                   <NavLink className="btn detail" relative="path" to={'..'} >Rent this van </NavLink> 
           </div>
        </div>
                
         </main>
     )
}