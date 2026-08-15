import { BrowserRouter, Route, Routes,Link } from 'react-router-dom'
import Layout from './components/Layout' 
import Home from './pages/Home'
import Vans from './pages/Vans/Vans'
import About from './pages/About'
import VanDetail from './pages/Vans/VanDetail'
import HostLayout from './components/HostLayout'
import Dashboard from './pages/Host/Dashboard'
import Income from './pages/Host/Income'
import HostVans from './pages/Host/HostVans'
import Reviews from './pages/Host/Reviews'
import HostVanInfo from './pages/Host/HostVanInfo'
import HostVanPricing from './pages/Host/HostVanPricing'
import HostVanPhotos from './pages/Host/HostVanPhotos'
import Login from './pages/Login'
import AuthRequired from './components/AuthRequired'
import NotFound from './components/NotFound'
import HostVanDetail from './pages/Host/HostVanDetail'
function App() {  
  return (
       <BrowserRouter>  
         <Routes>
              <Route     element={<Layout/>} > 
              
                    <Route index path='/'   element={<Home />} /> 
                    <Route  path='about' element={<About />} />  
                    <Route  path='vans' element={<Vans />} />   
                    <Route  path='login' element={<Login/>  }/>

                    <Route  path='vans/:id' element={<VanDetail/>} />   

                         <Route  element={<AuthRequired/>}>
                              <Route  path='host' element={<HostLayout/>}>
                                      
                                      <Route index   element= {<Dashboard />} /> 
                                      <Route path='income' element= {<Income />} /> 
                                      <Route path='vans' element= {<HostVans />} /> 
                                      <Route path='reviews' element= {<Reviews />} /> 

                                    <Route path='vans/:id' element={<HostVanDetail />}> 
                                      <Route index    element={<HostVanInfo />} />
                                      <Route path='pricing'  element={<HostVanPricing />} />
                                      <Route path='photos'  element={<HostVanPhotos/>} />
                                  </Route>
                                       
                              </Route> 

                     </Route >
          <Route path='*' element={<NotFound />} /> 
                </Route> 


            

         </Routes>

    </BrowserRouter>   


      
  )
}

export default App
