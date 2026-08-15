import { use, useEffect, useState } from "react";
import CardVan from "../../components/CardVan";
// import "../../../server.js";
import { NavLink, useLocation, useParams, useSearchParams } from "react-router-dom";
import Button from "../../components/Button.jsx";
import { getVans } from "../../api.js";

export default function Vans() {
  const [vans, setVans] = useState([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [params, setParams] = useSearchParams();  
  const [loading, setLoading] =useState(false)
  const [error, setError]=useState(null)
    const getSearchParams=params.get('type')
     
    const activeStyle = {
        fontWeight: "bold",
        textDecoration: "none",  
    };
 

  useEffect(() => {
      async function loadVans() {
                setLoading(true)
                try {
                    const data = await getVans()
                    setVans(data)
                } catch (error) {
                    setError(error)
                } finally {
                    setLoading(false)
                }
            }

            loadVans()
        
  },[]);


  if (error) {
        return <h1 aria-live="">There was an error: {error.message}</h1>
    }

  const vansEls = vans.map((van) => <CardVan params={params} getSearchParams={getSearchParams} key={van.id} van={van}></CardVan>);

  const filterVans = vans
    .filter((van) => van.type ===getSearchParams)
    .map((van) => <CardVan  params={params} getSearchParams={getSearchParams} key={van.id} van={van} />);


    function generateNewSearcParams(key,value){
         const newParams= new URLSearchParams(params)
            if(value==null){ 
                newParams.delete(key)
            }else{
                 newParams.set(key,value)
            }

            return `?${newParams.toString()}` 
    }

 

  return ( 

    <main className="vans">
           {!loading?(<>
                
                    <h1>Explore our Option </h1>
            <div className="filter">
              <Button>
                <NavLink
                  to={generateNewSearcParams('type','simple')} 
                  style={({ isActive }) => (isActive ? activeStyle : null)}
                  className={`simple ${getSearchParams==='simple'&&'type-simple'}`}>
                  Simple
                </NavLink>
              </Button>

              <Button   > 
                <NavLink 
                  to={generateNewSearcParams('type','luxury')}  
                  style={({ isActive }) => (isActive ? activeStyle : null)}
                  className={` luxury ${getSearchParams==='luxury'&&'type-luxury'}`}>
                  luxury
                </NavLink> 
              </Button>
              <Button > 
                <NavLink 
                  to={generateNewSearcParams('type','rugged')}  
                  style={({ isActive }) => (isActive ? activeStyle : null)}
                  className={` rugged ${getSearchParams==='rugged'&&'type-rugged'}`} >
                  Rugged
                </NavLink> 
              </Button>
              {getSearchParams&&(
              <Button> 
                <NavLink
                  to={generateNewSearcParams('type',null)} 
                  style={({ isActive }) => (isActive ? activeStyle : null)}
                  className={`clear`}>
                  Clear Filter 
                </NavLink> 
              </Button>)}
            </div>
            <div className="container-vans">
              {filterVans.length > 0 ? filterVans : vansEls}
            </div></>
           ):(<h1>Loading ...</h1>)}
    </main> 
  );
}
