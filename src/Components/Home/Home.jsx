import React from 'react'
import { FaFolderOpen, FaLongArrowAltLeft, FaPenNib, FaRegNewspaper, FaSlidersH, FaUser, FaUsers } from 'react-icons/fa'
import '../Home/Home.css'
import { IoIosArrowBack, IoIosArrowRoundBack } from 'react-icons/io'
import data from '../../../posts.json'
import BlogCard from '../BlogCard/BlogCard'
import Card from '../BlogCard/Card'
import { Link } from 'react-router-dom'
import { FaGear, FaMountainSun } from 'react-icons/fa6'
import { MdOutlineMail } from 'react-icons/md'
import img1 from '../../assets/images/photo-1507003211169-0a1dd7228f2d (2).jpeg'
import img2 from '../../assets/images/photo-1472099645785-5658abf4ff4e (1).jpeg'
import img3 from '../../assets/images/photo-1500648767791-00dcc994a43e (1).jpeg'



export default function Home() {
  return (
    <>
    
    <section style={{background:'#151209'}} className=' home  text-center'>

    <div className="container">
      <span className='badge mb-4'>مرحبا بك في عدسة</span>

    <h1>اكتشف <span>فن</span></h1>
    <h2 className='h1'>التصوير الفوتوغرافي</h2>
<p className='mb-5 mt-5'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>


  <Link to='/blog' className='link-1 ms-3 px-5 py-3 text-decoration-none text-white '>استكشف المقالات<FaLongArrowAltLeft className='me-2' size={20} /></Link>

<Link className='link-2 px-5 py-3 text-decoration-none text-white' to="/about">اعرف المزيد</Link>



<div className="container two">
  <div className="row  gy-3 ">

  <div className="col-sm-6 col-md-3 d-flex justify-content-center">

    <div className='sm-card p-3 text-center'>
      <FaRegNewspaper size={30} color='#FF6900'  />
      <p className='p1'>+50</p>
      <p className='p2' >مقالة</p>
    </div>

  </div>

      <div className="col-sm-6 col-md-3 d-flex justify-content-center">

    <div className='sm-card p-3 text-center'>
      <FaUsers  size={30} color='#FF6900'  />
      <p className='p1'>+10الف</p>
      <p className='p2' >قارئ</p>
    </div>

  </div>

    <div className="col-sm-6 col-md-3 d-flex justify-content-center">

    <div className='sm-card p-3 text-center'>
      <FaFolderOpen size={30} color='#FF6900'  />
      <p className='p1'>4</p>
      <p className='p2' >تصنيفات</p>
    </div>

  </div>

    <div className="col-sm-6 col-md-3 d-flex justify-content-center">

    <div className='sm-card p-3 text-center'>
      <FaPenNib size={30} color='#FF6900'  />
      <p className='p1'>6</p>
      <p className='p2' >كاتب</p>
    </div>

  </div>

</div>

</div>

    </div>

    </section>
    
    <section className='sec-two pt-5'style={{background:'#0A0A0A'}} >

    <div className="container pt-5">
      <span className='badge-color'>مميز</span>

    <h2 className='h5 mt-4'>مقالات مختارة</h2>
   <div className=' d-flex mb-5 justify-content-between align-items-center'>
     <p>محتوى منتقى لبدء رحلة تعلمك</p>
     <Link className='all' to="/blog">عرض الكل<span><IoIosArrowBack className='me-2' /></span></Link>
   </div>


    {data.posts.slice(0,3).map((item)=>{
        
       return <BlogCard key={item.id} item={item}  />
    })}

    </div>

    </section>
    
    <section className='sec-three' style={{backgroundColor:'#111111'}} >

    <div className="container text-center">
       <span className=' badge-color'>التصنيفات</span>
    <h1 className='mt-3'>استكشف حسب الموضوع</h1>
    <p className='para'>اعثر على محتوى مصمم حسب اهتماماتك</p>

    <div className="row gy-4  my-5">

      <div className="col-md-6 col-lg-3 d-flex justify-content-center">

      <div className="card  shadow-lg">
        <div className="icon position-relative">
        <FaGear style={{color:'#F46A13'}} className='icon-gear position-absolute z-3' size={25} />
      </div>
      <h6 className=' text-white mt-3'>اضاءه</h6>
      <p>3 مقالة</p>
      </div>

      </div>

       <div className="col-md-6 col-lg-3 d-flex justify-content-center">

      <div className="card  shadow-lg">
        <div className="icon position-relative">
        <FaUser  style={{color:'#F46A13'}} className='icon-gear position-absolute z-3' size={25} />
      </div>
      <h6 className=' text-white mt-3'>بورتريه</h6>
      <p>3 مقالة</p>
      </div>

      </div>

       <div className="col-md-6 col-lg-3 d-flex justify-content-center">

      <div className="card  shadow-lg">
        <div className="icon position-relative">
        <FaMountainSun style={{color:'#F46A13'}} className='icon-gear position-absolute z-3' size={25} />
      </div>
      <h6 className=' text-white mt-3'>مناظر طبيعيه</h6>
      <p>2 مقالة</p>
      </div>

      </div>

       <div className="col-md-6 col-lg-3 d-flex justify-content-center">

      <div className="card  shadow-lg">
        <div className="icon position-relative">
        <FaSlidersH style={{color:'#F46A13'}} className='icon-gear position-absolute z-3' size={25} />
      </div>
      <h6 className=' text-white mt-3'>تقنيات</h6>
      <p>5 مقالة</p>
      </div>

      </div>

    
       <div className="col-md-6 col-lg-3 mt-4 d-flex justify-content-center">

      <div className="card  shadow-lg">
        <div className="icon position-relative">
        <FaSlidersH style={{color:'#F46A13'}} className='icon-gear position-absolute z-3' size={25} />
      </div>
      <h6 className=' text-white mt-3'>معدات</h6>
      <p>5 مقالة</p>
      </div>
      </div>
    </div>

    </div>
    </section>
    
    <section style={{backgroundColor:'#0A0A0A'}} className='sec-four'>

    <div className="container">
      <span className=' badge-color'>الاحدث</span>
      <h2 className='mt-4'>أحدث المقالات</h2>
      <div className=' d-flex justify-content-between align-items-center'>
        <p>محتوى جديد طازج من المطبعة</p>
        <Link to="/blog">عرض جميع المقالات <FaLongArrowAltLeft className='arr' /></Link>
      </div>

      <div className="row">

           {data.posts.slice(3,6).map((item) => {
      return <div key={item.id} className="col-md-6 col-lg-4">
        <Card  item={item}/>
      </div>
    })}

      </div>
 
    </div>
    </section>
    
    <section style={{backgroundColor:'#0A0A0A'}} className="sec-five">

  <div className="container">

    <div className=' card-email p-5  shadow-lg text-center'>

    <div className="icon-email">
      <MdOutlineMail size={35} />
    </div>

    <h2 className='mt-4'>اشترك في <span>نشرتنا الإخبارية</span></h2>
    <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

    <div className=' mt-5 d-flex justify-content-center align-items-center'>
      <input type="text" className=' p-3 form-control w-50' placeholder='ادخل بريدك الالكتروني' />
      <button type='button' className='btn-sub px-4 py-3 me-2'>اشترك الان</button>
    </div>

    <div>

    <ul className=' list-unstyled d-flex align-items-center justify-content-center mt-4 '>

    <div className="images d-flex ms-3 ">
    <img className='rounded-5' src={img1} alt="person one" />
    <img className='rounded-5' src={img3} alt="person three" />
    <img className='rounded-5 ' src={img2} alt="person two" />
    </div>
    <li className='ms-4'>انضم لـ <span className=' text-white'>+10,000</span>مصور</li>
    <li className='ms-4'>بدون إزعاج</li>
    <li className='ms-4'>إلغاء الاشتراك في أي وقت</li>

    </ul>

    </div>
    </div>
</div>
    </section>
    
    
    
    
    
    
    </>
  )
}
