import {  useState,useEffect} from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import Button from "../../components/Button";
import {   getVan } from "../../api";

export default function HostVanDetail(){ 
 
    const [currentVan, setCurrentVan] =useState({}) 
    const [loading , setLoading] =useState('')
    const params=useParams()

  


        useEffect(()=>{
              setLoading('loading')  

                    async function van(){
                         
                       const van = await  getVan(params.id)

                       setCurrentVan(van)
                    }

                    van()
             setLoading('')
        },[])

    return (
          <main className="host-van-detail">
                        <NavLink relative="path"  to={'..'}>Back to all vans </NavLink>
              <div className="container">
                        {loading.length>0?<h2>{`${loading}...` }</h2>:''} 
    
                    <div className="host-van-detail">
                        <div className="header">
                            <img src={currentVan?.imageUrl} alt={currentVan?.type} />
                            <div className="rigth">
                                <Button className={`type-${currentVan?.type}`} >Simple</Button>
                                <h2>{currentVan?.name}</h2>
                                <h4>${currentVan?.price}/day</h4>
                            </div>   
                        </div>
                    </div> 
                    <nav>
                        <NavLink to=".">Detailed</NavLink>
                        <NavLink to="pricing">Pricing</NavLink>
                        <NavLink to="photos">Photo</NavLink>
                    </nav> 

                    <Outlet context={currentVan} />
              </div>
          </main>
    )
}