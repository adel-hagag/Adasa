import React from 'react'
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../footer/Footer';
import ScrollToTop from './../ScrollToTop/ScrollToTop';

export default function Layout() {
  return (
    <>
     <ScrollToTop />
   <Navbar/>
  
     <Outlet/>
 
   <Footer/>
    
    </>
  )
}
