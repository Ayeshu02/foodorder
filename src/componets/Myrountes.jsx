import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Aboutus from './Aboutus'
import Ourfood from './Ourfood'
import Ourlocation from './Ourlocation'
import Order from './Order'
import Appbar from './Appbar'
import Profile from './Profile'
import Register from './Register'
import Productdetail from './Productdetail'
import Userprofile from './Userprofile'


const Myrountes = () => {
  return (
    <>
    <Appbar/>
     <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/aboutus' element={<Aboutus/>}/>
        <Route path='/order' element={<Order/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/ourfood' element={<Ourfood/>}/>
        <Route path='/ourlocation' element={<Ourlocation/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/pruductdetails' element={<Productdetail/>}/>
        <Route path='/userprofile' element={<Userprofile/>}/>
        {/* <Route path='/carts' element={<Carts/>}/> */}
  
    </Routes> 
    </>
  )
}

export default Myrountes
