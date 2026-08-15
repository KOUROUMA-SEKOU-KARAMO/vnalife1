import { useState } from "react"
import { NavLink, replace, useLocation, useNavigate } from "react-router-dom"
import { loginUser } from "../api"

export default function Login(){

    const [formData, setFormData]=useState({
          email:'',
          password:''
    }) 
    const [status,setStatus]=useState('idle')
    const [error,setError]=useState(null)
    const navigate=useNavigate()
     
    const location=useLocation()
    const from =location.from || '/host'

 function handleSubmit(e){  
       
           
            async function connnectUser(){
                
                 const data= await loginUser() 
 

                    if(  formData.email===''|| formData.password===''){
                         setError("All fields must be filled it out ")
                          
                       return 
                    }

                    if(data.email===formData.email && data.password===formData.password){ 
                         setStatus('submitting')
                         navigate(from,{
                              replace:true,
                              state:{
                                isLogged:true
                              }
                         })
                         localStorage.setItem('loggedin',true)
                         setError(null)
                     }else{
                          setError(`${formData.email} or ${formData.password } does not exist, please try again`)
                     }


            }

 

             connnectUser()

          //     loginUser()
          //    .then(data=>{  
               
          //            localStorage.setItem('loggedin',true)
          //            if(data.email===formData.email && data.password===formData.password){ 
          //                 navigate(from,{replace:true})
          //                 setError(null)
          //            }


          // }).catch((err)=>{
          //      setError(err)
          // }).finally(()=>{
          //       setStatus('idle')
          // })
           
        }
  
    
     function handleChange(e){
         e.preventDefault() 
       const { name, value } = e.target
          
         setFormData(prev=>({...prev,  [name]:value}))
  }



   
         
     return(
          <main className="container-login">
                <div className="login">
                     <h3 style={{color: '#dc4a4a'}}>{location.state?.message}</h3>
                     <h1>Sign in to your account </h1>
                       {
                          error&&<h3 style={{color: '#fdfdd'}}>{error}</h3>
                       }
                     <form  action={handleSubmit} >
                         <input type="text " placeholder="Email address" 
                           onChange={(e)=>handleChange(e)}
                              value={formData.email}
                              name="email"
                         />
                         <input type="password" placeholder="Password" 
                           onChange={(e)=>handleChange(e)}

                              value={formData.password}
                              name="password"
                         />
                         <button  type="submit" disabled={status==='submitting'}    > {status==='submitting'?'Loging in ...':'login in '} </button>
                     </form>

                     <div className="link-create-account">Don't have an account? <NavLink  style={{color:'#FF8C38'}}>Create one now </NavLink> </div>
                </div>
          </main>
     )
}