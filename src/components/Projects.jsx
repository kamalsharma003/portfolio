// import React from 'react'

// const Projects = () => {
//     const prodects = [
//         {
//             id:1, 
//             image: proj1,
//             title:'E-Commerce Platform', 
//             desc: 'Mordern e-commerce solution', 
//             tech:['React', 'Node.js', 'MongoDB']
//         },
//          {
//             id:1, 
//             image: proj1,
//             title:'E-Commerce Platform', 
//             desc: 'Mordern e-commerce solution', 
//             tech:['React', 'Node.js', 'MongoDB']
//         },
//          {
//             id:1, 
//             image: proj1,
//             title:'E-Commerce Platform', 
//             desc: 'Mordern e-commerce solution', 
//             tech:['React', 'Node.js', 'MongoDB']
//         },
//     ]
//   return (
//     <section className='py-16 bg-gray-900 ' id='projects'>
//         <div className='container mx-auto px-4 max-w-7xl'>
//             <div className='text-center mb-10'>
//                 <h2 className='text-4xl md:text-5xl font-extrabold text-white'>
//                     Projects.

//                 </h2>
//                 <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'>

//                 </div>
//                 <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5'>
//                     {Projects.map((project) =>(
//                         <div key={project.id} className='bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300'>
//                             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77l7d9lsuiXBU6sP9-OleICwDqzsYdU8iIA&s" alt={project.title} className='w-full h-44 object-cover hover:opecity-90 transition-opacity duration-300' />
//                             <div className='p-4'>
//                                 <h3 className='text-lg font-semibold text-white gorup-hover:text-primary transition-colors'>{project.title}</h3>
//                                 <p className='text-gray-400 text-sm mt-1'>{project.desc}</p>
//                                 <div className='flex flex-wrap gap-1.5 mt-3'>
//                                     {project.tech.map((tec, idx) =>(
//                                         <span key={idx} className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-300'>{tec}</span>
//                                     ))}
//                                 </div>

//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </div>

//         </div>


//     </section>
    
      
    
//   )
// }

// export default Projects

import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77l7d9lsuiXBU6sP9-OleICwDqzsYdU8iIA&s',
      title: 'E-Commerce Platform',
      desc: 'Modern e-commerce solution',
      tech: ['React', 'Node.js', 'MongoDB'],
    },

    {
      id: 2,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77l7d9lsuiXBU6sP9-OleICwDqzsYdU8iIA&s',
      title: 'Portfolio Website',
      desc: 'Responsive personal portfolio website',
      tech: ['React', 'Tailwind CSS', 'Vite'],
    },

    {
      id: 3,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77l7d9lsuiXBU6sP9-OleICwDqzsYdU8iIA&s',
      title: 'Dashboard UI',
      desc: 'Admin dashboard with analytics',
      tech: ['React', 'Chart.js', 'Firebase'],
    },
  ];

  return (
    <section
      className='py-16 bg-gray-900'
      id='projects'
    >
      <div className='container mx-auto px-4 max-w-7xl'>
        
        {/* Heading */}
        <div className='text-center mb-10'>
          <h2 className='text-4xl md:text-5xl font-extrabold text-white'>
            Projects.
          </h2>

          <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'></div>
        </div>

        {/* Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          
          {projects.map((project) => (
            <div
              key={project.id}
              className='group bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300'
            >
              
              <img
                src={project.image}
                alt={project.title}
                className='w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300'
              />

              <div className='p-4'>
                
                <h3 className='text-lg font-semibold text-white group-hover:text-primary transition-colors'>
                  {project.title}
                </h3>

                <p className='text-gray-400 text-sm mt-1'>
                  {project.desc}
                </p>

                <div className='flex flex-wrap gap-1.5 mt-3'>
                  
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-300'
                    >
                      {tech}
                    </span>
                  ))}

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;