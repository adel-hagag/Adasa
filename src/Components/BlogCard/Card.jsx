import React from 'react'
import { IoIosArrowBack, IoMdTime } from 'react-icons/io'
import { Link } from 'react-router-dom'
import '../BlogCard/Card.css'

export default function Card({item , view}) {
    const {image , title , category , readTime , excerpt , date , slug } = item
    const { name , avatar , role} = item.author
    
  return (
    <>

  <Link to={`/blog/${slug}`} className=' text-decoration-none text-white' >

  <div className="container mt-5">
   
             <div className={`mb-5 card shadow-lg rounded-5   `}>
     <div  >

         <div className='image'>
          <img className={`rounded-top-5  img-fluid w-100 position-relative ${view == 'grid'?'w-100':'w-50 '}`} src={image} alt={title} />
        </div>
    
        <div className='p-4 card-content'>
          <span className='span-badge rounded-4 px-3 py-1 ms-3'>{category}</span>
          <div className='meta-span'>
            <span className='span-one'><IoMdTime className='ms-1' size={18} />{readTime}</span>
          <span className=' span-date me-4'>{date}</span>
          </div>
          <h4>{title}</h4>
          <p className='mb-5'>{excerpt}</p>
    
    
       <div className='footer-end d-flex justify-content-between align-items-center'>
           <div className=' d-flex  align-items-center'>
            <div className='image-avatar mt-4'>
              <img className=' img-fluid w-100 rounded-circle' src={avatar} alt={name} />
            </div>

            <div className=' text-white info me-2 mt-4'>
              <h6>{name}</h6>
            <span>{role}</span>
            </div>

            
          </div>
              <button style={{color: '#F36712'}} className='mt-4 a-arrow border-0'  ><IoIosArrowBack  className='icon-back ' size={20}   /></button>
       </div>
          
            
        </div>
       </div>
   </div>
        </div>
   
  </Link>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}