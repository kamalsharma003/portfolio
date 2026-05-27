// import React from 'react'

// const ContactSection = () => {
//     const ContactInfo = [
//         {
//             id:1,
//             icon: FaEnvelope,
//             title: 'Email', 
//             value: 'hello@example.com',
//             link:'mailto:hollo@example'
//         },
//         {
//             id:2,
//             icon: FaPhone,
//             title: 'Phone', 
//             value: '123 456 789',
//             link:'tel:+7014140184'
//         },
//         {
//             id:3,
//             icon: FaEnvelope,
//             title: 'Email', 
//             value: 'hello@example.com',
//             link:'mailto:hollo@example'
//         },
//     ]
//   return (
//    <section className='py-20 bg-gray-900' id='contact'>
//     <div className='container mx-auto px-4 max-w-6xl'>
//         <div className='text-center mb-12'>
//             <h2 className='text-3xl md:text-5xl font-extrabold text-white mb-2'>
//                 Let's Connect.
//             </h2>
//             <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'>

//             </div>

//         </div>
//         <div  className='grid md:grid-cols-2 gap-8'>
//             <div>
//                 <p className='text-gray-400 mb-8 leading-relaxed'>
//                     Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore dolor eaque natus odio doloribus blanditiis velit ipsa provident ea at?

//                 </p>
//                 <div className='space-y-6'>{ContactInfo.map((info) =>(
//                     const Icon =info.icon;
//                     return(
//                         <div key={info.id} className='flex items-center gap-4 group'>
//                             <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
//                             <Icon size ={18} className='text-primary'/>
//                             </div>
//                             <div>
//                                 <h4 className='text-white font-medium text-sm'>{info.title}

//                                 </h4>
//                                 {info.link ? (
//                                     <a href={info.link} className='text-gray-400 text-sm hover:text-primary transition-colors'
//                                     target={info.title === 'Location' ? '_self' : '_blank'}
//                                     rel={info.title === 'Location' ? '' : 'noopener noreferrer' }>{info.value}</a>
//                                 ) : (
//                                     <p className='text-gray-400 text-sm'>
//                                         {info.value}

//                                     </p>
//                                 )}
//                             </div>

//                         </div>
//                     )
//                 ))}

//                 </div>
//                 <div className='bg-gray-800 rounded-lg p-6'>
//                     <form >
//                         <div className='mb-4'>
//                             <label htmlFor="email" className='text-white block mb-2 text-sm font-medium'>Email</label>
//                             <input type="email" id='email'  className='w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors' placeholder='your@email.com' required/>
//                         </div>
//                              <div className='mb-6'>
//                             <label htmlFor="message" className='text-white block mb-2 text-sm font-medium'>Email</label>
//                             <input type="message" id='email'  className='w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors' placeholder='your Message...' rows='4' required/>
//                         </div>
//                         <button type='submit' className='w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80'>
//                         Send Message

//                         </button>

//                     </form>

//                 </div>


//             </div>

//         </div>

//     </div>

//    </section>
//   )
// }

// export default ContactSection


import React from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const ContactSection = () => {
  const contactInfo = [
    {
      id: 1,
      icon: FaEnvelope,
      title: 'Email',
      value: 'kamalsharma701414@gmail.com',
      link: 'mailto:kamalsharma70141@gmail.com',
    },

    {
      id: 2,
      icon: FaPhone,
      title: 'Phone',
      value: '+91 7014140184',
      link: 'tel:+917014140184',
    },

    {
      id: 3,
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Jaipur, Rajasthan',
      link: '#',
    },
  ];

  return (
    <section
      className='py-20 bg-gray-900'
      id='contact'
    >
      <div className='container mx-auto px-4 max-w-6xl'>
        
        {/* Heading */}
        <div className='text-center mb-12'>
          <h2 className='text-3xl md:text-5xl font-extrabold text-white mb-2'>
            Let&apos;s Connect.
          </h2>

          <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'></div>
        </div>

        <div className='grid md:grid-cols-2 gap-8'>
          
          {/* Left Side */}
          <div>
            <p className='text-gray-400 mb-8 leading-relaxed'>
            Driven by creativity and clean code, I enjoy building responsive web experiences and continuously learning new technologies.
            </p>

            {/* Contact Info */}
            <div className='space-y-6'>
              
              {contactInfo.map((info) => {
                const Icon = info.icon;

                return (
                  <div
                    key={info.id}
                    className='flex items-center gap-4 group'
                  >
                    <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                      <Icon
                        size={18}
                        className='text-primary'
                      />
                    </div>

                    <div>
                      <h4 className='text-white font-medium text-sm'>
                        {info.title}
                      </h4>

                      {info.link ? (
                        <a
                          href={info.link}
                          className='text-gray-400 text-sm hover:text-primary transition-colors'
                          target={
                            info.title === 'Location'
                              ? '_self'
                              : '_blank'
                          }
                          rel={
                            info.title === 'Location'
                              ? ''
                              : 'noopener noreferrer'
                          }
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className='text-gray-400 text-sm'>
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side Form */}
          <div className='bg-gray-800 rounded-lg p-6'>
            <form>
              
              <div className='mb-4'>
                <label
                  htmlFor='email'
                  className='text-white block mb-2 text-sm font-medium'
                >
                  Email
                </label>

                <input
                  type='email'
                  id='email'
                  className='w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors'
                  placeholder='your@email.com'
                  required
                />
              </div>

              <div className='mb-6'>
                <label
                  htmlFor='message'
                  className='text-white block mb-2 text-sm font-medium'
                >
                  Message
                </label>

                <textarea
                  id='message'
                  rows='4'
                  className='w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors'
                  placeholder='Your Message...'
                  required
                ></textarea>
              </div>

              <button
                type='submit'
                className='w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors'
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
