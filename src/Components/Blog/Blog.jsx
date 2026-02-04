import React from 'react'
import { useState } from 'react'
import Card from '../BlogCard/Card'
import { FaBookOpen } from 'react-icons/fa'
import data from '../../../posts.json'
import { IoIosArrowBack } from 'react-icons/io'
import '../Blog/Blog.css'
import FilterationBtn from './FilterationBtn'
import { CiBoxList } from 'react-icons/ci'
import { IoGrid } from 'react-icons/io5'
import BlogCard from './../BlogCard/BlogCard';
// import '../BlogCard/Card.css'

export default function Blog() {
  const [filter, setfilter] = useState('جميع المقالات')
  const [search, setsearch] = useState('')
  const [view, setview] = useState('grid')

  const filterBlog = data.posts.filter((item)=>{
    return filter == 'جميع المقالات' || item.category == filter
  }).filter((item)=>{
    return item.title.includes(search)
  })

  const categories = [ 'جميع المقالات' , ...new Set(data.posts.map((item)=>{
    return item.category
  }))]




  return (
    <>
    

 <div className="blog">
    <div className="container">
     <div>

    <span className='badge-color span-blog'><FaBookOpen className='ms-2' />مدونتنا</span>
    <h1 className='mt-3'>استكشف <span style={{color:'#FA8C1A'}}>مقالاتنا</span></h1>
  
    <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>

    </div>


    <div className='search-input  d-flex justify-content-between align-items-center'>

    <input type="search" value={search} onChange={(e)=>setsearch(e.target.value)} className=' form-control w-25' placeholder='ابحث في المقالات...' />

    <FilterationBtn categories={categories} filter={filter} setfilter={setfilter} />

    </div>

<hr className='border'  />

    <div className='  d-flex justify-content-between align-items-center'>
      <p>عرض <span></span>مقالات</p>

      <div className='icons-view d-flex gap-2'>
        <div className={`${view == 'grid'?' bg-color p-2 d-flex justify-content-center align-items-center rounded-3 text-white': ''}`} onClick={()=>setview('grid')}>
          <IoGrid size={22} />
        </div>
        <div className={`${view == 'list'?' bg-color p-2 d-flex justify-content-center align-items-center rounded-3 text-white': ''}`} onClick={()=>setview('list')} >
          <CiBoxList size={22} />
        </div>
      </div>
    </div>


        <div className="row my-5">
        {
          view === 'grid'
            ? filterBlog.slice(0,6).map(item => (
                <div className="col-lg-4 col-md-6" key={item.id}>
                  <Card item={item} />
                </div>
              ))
            : filterBlog.slice(0,6).map(item => (
                <BlogCard item={item} view="list" key={item.id} />
              ))
        }
      </div>
    
   </div>
 </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}
