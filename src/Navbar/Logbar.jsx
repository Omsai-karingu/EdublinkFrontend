import React from 'react'
import { Link } from 'react-router-dom';
import { IoMdCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaLongArrowAltRight } from "react-icons/fa";
const Logbar = () => {
  return (
    <>

    <div>
        <div className='bg-black h-[50px] w-full flex justify-between items-center px-5'>
            <div className='flex items-center gap-4'>
            <span className='text-[#808080] flex items-center justify-center' href=""><IoMdCall className=' text-[#1AB69D]'/><a href="" > Call: 123 4561 5523 </a></span> 
             <span className='text-[#808080] flex items-center justify-center' href=""><MdEmail className=' text-[#1AB69D]'/><a href="" > Email:abc@gmail.com</a></span>
             </div>
             <div className='flex items-center gap-4'>
                <Link to='/register'><button className='text-[#808080]'>Login/Register</button></Link>
                <button className='text-white bg-[#1AB69D] rounded-2xl flex p-2.5 items-center justify-center gap-2'>Apply Now <FaLongArrowAltRight/></button>
             </div>
        </div>
    </div>

    </>
  )
}

export default Logbar