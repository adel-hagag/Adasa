import React from 'react'
import { FaUsers, FaRegNewspaper, FaPenNib, FaBookOpen } from 'react-icons/fa';
import '../About/About.css'
import { Link } from 'react-router-dom';
import { MdOutlineMail } from 'react-icons/md';

export default function About() {
  return (
    <>
    <section style={{backgroundColor:"#0E0D0A"}} className="about  vh-100">

    <div className="container">

    <div className=' text-center'>
        <span className='span-about px-3 py-2 badge-color'>من نحن</span>
        <h1>مهمتنا هي <span>الإعلام والإلهام</span></h1>
        <p>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية <br /> لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من  <br />خلال محتوى عالي الجودة.</p>
    </div>

    <div className="row">

    <div className="col-md-6 col-lg-3 d-flex justify-content-center">

    <div className='card-about shadow-lg'>

    <div className='icon-users'>
    <FaUsers size={35} />
    </div>
    <h6>+2مليون</h6>
    <span>قارئ شهرياً</span>

    </div>
        </div>

   <div className="col-md-6 col-lg-3 d-flex justify-content-center">

    <div className='card-about shadow-lg'>

    <div className='icon-users'>
    <FaRegNewspaper  size={35} />
    </div>
    <h6>+500</h6>
    <span>مقالة منشورة </span>

    </div>
        </div>

           <div className="col-md-6 col-lg-3 d-flex justify-content-center">

    <div className='card-about shadow-lg'>

    <div className='icon-users'>
    <FaPenNib size={35} />
    </div>
    <h6>+50</h6>
    <span>كاتب خبير </span>

    </div>
        </div>

           <div className="col-md-6 col-lg-3 d-flex justify-content-center">

    <div className='card-about shadow-lg'>

    <div className='icon-users'>
    <FaBookOpen size={35} />
    </div>
    <h6>+15</h6>
    <span>تصنيف </span>

    </div>
        </div>
    </div>
    </div>

    </section>
    
    <section className="question">

    <div className="text-center">
        <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
        <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء <br /> التحية، لا تتردد في التواصل.</p>
        <div className=' d-flex gap-3 justify-content-center mt-5'>
             <Link className='link-mail' to='/'><span><MdOutlineMail className='ms-2' size={20} /></span>تواصل معنا</Link>
        <Link className='link-blog' to='/blog'>تصفح المقالات</Link>
        </div>
    </div>











    </section>
    
    
    
    
    
    
    </>
  )
}
