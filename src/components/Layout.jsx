 
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Main from './Main'
import Footer from './Footer'

 export default function Layout(){
     
      return (
         <> 
           {/* header  */} 

            <Header />
           {/* main   */} 
              <Outlet/>
            
           {/* Footer   */} 
           <Footer />
          
          </>
      )
     
 }