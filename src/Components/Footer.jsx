import React from 'react'

const Footer = () => {
  return (
    <div className='grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4  bg-[#F0F4F5] pt-10 gap-5 px-10'>
        {/* section1*/}
        <div className='w-[300px] '>
              <a href="">
              <img
                alt="Edu-blink"
                src="https://demo.edublink.co/wp-content/uploads/2023/06/logo-dark.png"
                className="h-13 w-auto bg-[white]"
              />
              </a>  
            <p>Lorem ipsum dolor amet consecto adi pisicing elit 
                sed eiusm tempor incidid unt labore dolore.</p>            
            <ul>
                <li>Add: 70-80 Upper St Norwich NR2</li>
                <li>Call: +01 123 5641 231</li>
                <li>Email: info@edublink.co</li>
            </ul> 
        </div>

                {/* section2*/}
        <div className=''>
            <h3 className='text-[black] font-bold text-2xl'>Online Platform</h3>
            <ul className='space-y-2'>
                <li>About</li>
                <li>Course</li>
                <li>Instructor</li>
                <li>Events</li>
                <li>Instructor Details</li>
                <li>Purchase Guide</li>
            </ul>
        </div>

        {/* section3 */}
        <div className='gap-3'>
        <h3 className='text-[black] font-bold text-2xl'>Links</h3>
        <ul className='space-y-2'>
            <li>Contact us</li>
            <li>Gallery</li>
            <li>News & Articles</li>
            <li>FAQ’s</li>
            <li>Coming Soon</li>
            <li>Sign In/Registration</li>
        </ul>
        </div>

        {/* section4 */}
        <div>
        <h3 className='text-[black] font-bold text-2xl'>Contacts</h3>
        <p className='space-y-2'>Enter your email address to register to our newsletter subscription</p>
        <input type="text" placeholder='Your Email' className='bg-[white] text-center' />
        <button className='w-[143px] bg-[#1AB69D]' style={{borderRadius:"5px 5px 5px 5px"}}>Subscribe</button>
        </div>
    </div>
  )
}

export default Footer