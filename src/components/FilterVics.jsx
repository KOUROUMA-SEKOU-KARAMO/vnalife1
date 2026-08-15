

export default function FilterVics(){ 
    return (
         <div className="container-filter">
              <NavLink to={'simple'}>Simple</NavLink>
              <NavLink to={'luxury'}>Luxury</NavLink>
              <NavLink to={'rugged'}>Rugged</NavLink>
              <NavLink to={'all-type'}>Clear filters</NavLink>
         </div>
    )
}