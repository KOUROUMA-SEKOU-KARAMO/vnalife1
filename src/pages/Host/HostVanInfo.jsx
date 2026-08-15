import { useOutletContext } from "react-router-dom"

export default function HostVanInfo(){ 

    const {description,name, type}= useOutletContext()
 
    return (
          <div className="van-info">
                <div className="info">
                  <p><strong>Name: </strong>{name}</p>
                    <p><strong>Category:</strong>{type}</p>
                    <p> <strong>Descritpion: </strong> {description}</p>
                    <p> <strong>Visibility: </strong> Public</p>
                </div>
          </div>
    )
}