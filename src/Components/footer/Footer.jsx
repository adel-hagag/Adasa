import React from 'react'
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import '../footer/Footer.css'
import { Link } from 'react-router-dom';
import data from '../../../posts.json'

export default function Footer () {
  return (
    <>
    
    <footer className='footer' style={{background:'#110F0A'}}>

<div className="container">
    <div className="row gy-4">

        <div className="col-md-6 col-lg-3">
            <div className='d-flex align-items-center'>
                <div className="div- me-2">
                    <span>ع</span>
                </div>
                <span className='adasa me-2' >عدسة</span>
            </div>
            <p>مدونة متخصصة في فن التصوير الفوتوغرافي، <br />
                 نشارك معكم أسرار المحترفين ونصائح عملية<br /> لتطوير مهاراتكم</p>

            <div className="icons d-flex  gap-3 mt-4 ">
               <Link to={data.siteInfo.social.twitter} target='_blank' ><span> <BsTwitterX  size={25} className='i' /></span></Link>
                <Link to={data.siteInfo.social.github} target='_blank'><span><FaGithub size={25} className='i' /></span></Link>
                <Link to={data.siteInfo.social.linkedin} target='_blank'><span><FaLinkedin size={25} className='i' /></span></Link>
                <Link to={data.siteInfo.social.youtube} target='_blank'><span><FaYoutube size={25} className='i' /></span></Link>
            </div>
        </div>

   <div className="col-md-6 col-lg-3">
      <div className='d-flex  '>
        <div className="border-line ms-2">

        </div>
        <h6 className=' text-white'>استكشف</h6>
      </div>
    <ul className="links list-unstyled mt-4">
        <li className='mb-3'><Link to="/home">الرئيسيه</Link></li>
        <li className='mb-3'><Link to="/blog">المدونه</Link></li>
        <li className='mb-3'><Link to="/about">من نحن</Link></li>
    </ul>
        </div>

   <div className="col-md-6 col-lg-3">
      <div className='d-flex'>
        <div className="border-line ms-2">

        </div>
        <h6 className='text-white'>التصنيفات</h6>
      </div>

    <ul className="links list-unstyled mt-4">
       <li className='mb-3'> <Link to="http://">اضاءه</Link></li>
       <li className='mb-3'>  <Link to="">بورتريه</Link></li>
       <li className='mb-3'>  <Link to=""> مناظر طبيعيه</Link></li>
       <li className='mb-3'><Link to="">تقنيات</Link></li>
    </ul>

        </div>

   <div className="col-md-6 col-lg-3">
      <div className='d-flex'>
        <div className="border-line ms-2">

        </div>
        <h6 className=' text-white'>ابقي على اطلاع</h6>
      </div>
<p className='pag'>اشترك للحصول على أحدث المقالات والتحديثات.</p>
    <input type="text" className=' form-control' placeholder='ادخل بريدك الالكتروني' />
    <button  className='btn px-5 py-3 rounded-5  fw-medium text-white mt-3 w-100'>اشترك</button>
        </div>


    </div>
</div>


<div className="container-two">
    <div className='d-flex justify-content-between align-items-center'>

    <div className='foot'>
        <p>© 2026 عدسة. صنع بكل <span><i class="fa-solid fa-heart" style={{color:"#f06000"}}></i></span> جميع الحقوق محفوظة.</p>
    </div>

<div>
    <Link className='ms-3' to="">شروط الخدمة</Link>
    <Link className='me-3' to="">سياسة الخصوصية</Link>
</div>


</div>
</div>










    </footer>
    
    
    
    
    
    
    
    
    
    </>
  )
}
