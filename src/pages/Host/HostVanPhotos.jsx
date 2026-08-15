import { useOutletContext } from "react-router-dom"

export default function HosVanPhotos(){ 

     const {imageUrl,type }= useOutletContext()

    //  console.log(useOutletContext())
    return (
          <di className="van-photo">  
                <img src={imageUrl} alt={type} /> 
          </di>
    )
}