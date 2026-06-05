import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import { FaLongArrowAltRight } from "react-icons/fa";

const Contact = () => {
  const navigate = useNavigate();
  return (
    <>
    <div className="relative w-full bg-[#F5F9FA] ">
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Contact Us
          </h1>
          <div className="mt-4 text-gray-600 text-sm">
            <span>Home</span> <span className="mx-2">›</span> <span>Contact</span>
          </div>
        </div>
      </div>


      <div className='flex ml-8 p-8 text-[#181818] gap-3'>
        <div className=''>
          <h3 className='font-extrabold'>We're Always Eager to Hear From You!</h3>
          <h4 className='font-extrabold'>Address</h4>
          <p>Studio 76d, Riley Ford, North Michael chester, CF99 6QQ</p>
          <h3 className='font-extrabold'>Email</h3>
          <a className='font-extrabold'>edublink@example.com</a>
          <h3 className='font-extrabold'>Phone</h3>
          <a className='font-extrabold'>(+091) 413 554 8598</a>
        </div>
        <div className='ml-5 border-amber-50 w-2xl ml-40'>
          <h4 className='font-extrabold'>Get In Touch</h4>
          <p className='mb-4'>Fill out this form</p>
          <Formik
       initialValues={{name:'', email: '', subject: '',message:'' }}
       validate={values => {
         const errors = {};
         if (!values.email) {
           errors.email = 'Required';
         } else if (
           !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
         ) {
           errors.email = 'Invalid email address';
         }
         return errors;
       }}
       onSubmit={(values, { setSubmitting }) => {
         setTimeout(() => {
           alert(JSON.stringify(values, null, 2));
           setSubmitting(false);
         }, 400);
       }}
     >
       {({
         values,
         errors,
         touched,
         handleChange,
         handleBlur,
         handleSubmit,
         isSubmitting,
         /* and other goodies */
       }) => (
        
         <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
           <input
             type="text"
             name="name"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.name}
             placeholder='Your name*'
             className='border-b'
           />
           {errors.email && touched.email && errors.email}
           <input
             type="email"
             name="email"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.email}
             placeholder='Enter Your email*'
             className='border-b'
           />
           <input
             type="text"
             name="subject"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.subject}
             placeholder='Subject'
             className='border-b'
           />
           <input
             type="text"
             name="message"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.message}
             placeholder='Your message'
             className='border-b'
           />
           {errors.password && touched.password && errors.password}
           <button type="submit"  className='flex items-center w-fit p-3 rounded-2xl align-middle bg-[#1AB69D] text-[white]' disabled={isSubmitting}>
             Submit <span className='ml-4'><FaLongArrowAltRight/></span>
           </button>
         </form>
         
       )}
     </Formik>
        </div>
      </div>
    </>
  )
}

export default Contact