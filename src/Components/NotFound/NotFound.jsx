import React from 'react'
import { FaHome, FaLockOpen } from 'react-icons/fa'
import '../NotFound/NotFound.css'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
    
<div className='text-center not-found'>
        <h1>404</h1>
    
    <h4 className=' text-white'>عفواً! الصفحة غير موجودة</h4>
    
    <p className='mt-4 '>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى <br />المسار الصحيح</p>
    
    
   <div className='mt-5 d-inline-block '>
     <Link className='link-home ms-3 px-4 py-3' to="/home"><FaHome className='ms-2' size={20} />الذهاب للرئيسيه</Link>
    
    <Link className='link-search px-4 py-3' to="/blog"><span><FaLockOpen size={20} className='ms-2' /></span>تصفح المقالات</Link>
   </div>
    
    
    <div className='end text-center'>
        <span className='mt-5 d-block'>قد تجد هذه مفيدة:</span>

        <ul className=' d-flex justify-content-center align-items-center mt-3 text-white list-unstyled '>
            <li className='me-4'><Link to="/blog">المدونه</Link></li>
            <li className='me-4'><Link to="/about">من نحن</Link></li>
            <li className='me-4'><Link to="">الخصوصيه</Link></li>
        </ul>
    </div>
</div>
    
    
    
    
    
    
    
    
    </>
  )
}
