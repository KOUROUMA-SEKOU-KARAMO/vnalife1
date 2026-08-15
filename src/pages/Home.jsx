

import { NavLink  } from "react-router-dom"

export default function Home(){
     return (
         <main className="home">
               <h1>You got the travel plans, we got the travel vans.</h1>
               <p>Add adventure to your life by joining #vanlife movement. REnt the perfect van to make your perfect road trip.</p>
                   

                   <NavLink to='/vans' >Find your van </NavLink>
         </main>
     )
}