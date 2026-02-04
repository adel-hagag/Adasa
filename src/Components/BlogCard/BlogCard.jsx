import React from 'react'
import { IoIosArrowRoundBack, IoMdTime } from 'react-icons/io'
import { Link } from 'react-router-dom'
import '../BlogCard/BlogCard.css'

export default function BlogCard( {item}) {
    const {image , title , category , readTime , excerpt , date , slug } = item
    const { name , avatar} = item.author
  return (
    <>

  <Link to={`/blog/${slug}`} className=' text-decoration-none text-white' >

   <div className='mb-5 card-art shadow-lg rounded-5'>
     <div  className=' d-flex '>

         <div className='image'>
          <img className='  h-100 rounded-end-5  img-fluid w-100' src={image} alt={title} />
        </div>
    
        <div className='p-5 card-content'>
          <span className=' badge-color px-3 py-2 ms-3'>{category}</span>
          <span className='span-i'><IoMdTime className='ms-1' size={18} />{readTime}</span>
          <h4>{title}</h4>
          <p>{excerpt}</p>
    
    
       <div className=' d-flex justify-content-between align-items-center'>
           <div className=' d-flex  align-items-center'>
            <div className='img-avatar mt-5'>
              <img className=' img-fluid w-100 rounded-circle' src={avatar} alt={name} />
            </div>

            <div className=' info me-2 mt-5'>
              <h6>{name}</h6>
            <span>{date}</span>
            </div>

            
          </div>
              <Link style={{color: '#F36712'}} className='mt-5 a-art' href="">اقرا المقال<IoIosArrowRoundBack  className='icon-back me-2' size={25}   /></Link>
       </div>
          
            
        </div>
       </div>
   </div>
  
  </Link>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}
