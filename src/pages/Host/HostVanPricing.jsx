import { useOutlet, useOutletContext } from "react-router-dom"

export default function HostVanPricing(){ 

    const {price} =useOutletContext()
    return (
          <div className="pricing">
               <h1>${price}/day</h1>
          </div>
    )
}