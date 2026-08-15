import { useEffect, useState } from "react"
import HostVan from "./HostVan"
import { useParams } from "react-router-dom"
import {  getHostVans } from "../../api"

export default function HostVans(){ 
      const [vans, setVans]=useState([])
    
      const params=useParams()

       useEffect(()=>{ 

         async function  hostVans(){ 
             const hostVans =await getHostVans('123') 

              setVans(hostVans)
         }
           

                 hostVans()
        },[]) 
 
     
         const displayVans=vans.map(van=><HostVan  params={params} van={van} />)
       
    return (
          <main className="host-vans">
               <h1> Your listed vans </h1>
         
                <ul className="container-list"> 
                    {displayVans.length>0&&displayVans}
                </ul>
          </main>
    )
}