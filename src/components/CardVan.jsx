import { NavLink } from "react-router-dom"

export default function CardVan({van,params,getSearchParams}){ 
 
    return(
        <div className="card-van">
             <div className="card-header">
                  
                 <NavLink   to={van.id } state={{search:`?${params.toString()}`,type:getSearchParams}}>
                 <img src={van.imageUrl} alt="image  " /> 
                 </NavLink>
             </div>
           <div className="card-body">
                    <h2 className="left">
                        {van.name}
                    </h2>
                    <div className="right"> 
                        <span className="price">${van.price}/day </span> 
                    </div>

           </div>

           <div className="card-footer">
               <button className={`btn type-${van.type}  btn-detail`}>{van.type}  </button>
           </div>
        </div>
    )
}