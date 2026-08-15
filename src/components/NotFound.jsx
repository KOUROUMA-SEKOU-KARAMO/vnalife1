import { NavLink } from "react-router-dom";
import Main from "./Main";

export default  function NotFound(){ 
    return (
    <main className="err-404-container">
    <h1>Sorry, the page you were looking for not found </h1>
       <NavLink to={"/"} className="btn error-404">Return to home</NavLink>
    </main>
    )
}