import React from 'react'

export default function FilterationBtn({categories , filter , setfilter}) {
  return (
    <div className=' d-flex justify-content-center align-items-center gap-3 my-3'>
    
    { categories.map((category)=>{
        return(
            <button  className={` filter-btn ${filter == category? `active-btn text-white ` : ''} `} onClick={()=> setfilter(category)}>{category}</button>
        )
    })}
    
    
    
    
    
    
    
    
    
    
    
    
    </div>
  )
}
