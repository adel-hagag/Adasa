import React from 'react'
import { IoSearch } from 'react-icons/io5'
import adasa from '../../assets/images/logo-GdqARQRt.png'
import '../Navbar/Navbar.css'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const path = location.pathname
 
  return (
    <>
 <div style={{background:'#161616' , height:'80px'}} className='w-100 navbar position-fixed top-0 z-3 d-flex justify-content-evenly align-items-center'>
     
     <div className='d-flex '>
    
        <div className='img'>
          <img className=' img-fluid ' src={adasa} alt="adasa" width={45} height={30} />
        </div>
     
      <div className="content me-3">
        <h3 className='text-white'>عدسة</h3>
        <h4>عالم التصوير الفوتوغرافي</h4>
      </div>
    </div>

   
      <ul className='ul list-unstyled d-flex mt-1'>

       <li className='ms-3 '>
         <NavLink className={`nav text-decoration-none ${path === '/'? 'active' : ''}`} to="/home">الرئيسيه</NavLink>
         </li>

        <li className='ms-3'>
          <NavLink className='nav text-decoration-none' to="/blog">المدونه</NavLink>
        </li>

       <li className='ms-3'>
         <NavLink className=' nav text-decoration-none' to="/about">من نحن</NavLink>
       </li>
      </ul>
   
   <div>
   
       <IoSearch  size={20} className='search-icon' />
    <Link className='btn rounded-5 text-white px-4 py-2 me-3' to='/blog' >ابدأ القراءة</Link>

   </div>
 </div>
    
    
    </>
  )
}
