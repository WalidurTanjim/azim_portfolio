import design from "../assets/icons/responsive_design.png"
import development from "../assets/icons/development.png"
import database from "../assets/icons/database.png"
import debug from "../assets/icons/debug.png"

const Skills = () => {
     return (
          <section className='services rounded-bl-[40px] rounded-br-[40px]'>
               <div className='container mx-auto px-2 md:px-5 lg:px-8 py-20'>
                    {/* <SectionTitle text="Collaborate with brands and agencies to create impactful results" /> */}

                    <div className=''>
                         {/* Section Title */}
                         <div className="text-center max-w-2xl mx-auto mb-14">
                              <h2 className="text-3xl md:text-4xl font-bold">My <span className="text-orange-500">Development Skills</span></h2>
                              <p className="text-gray-500 mt-4">A clear workflow I follow to transform ideas into high quality digital products.</p>
                         </div>

                         {/* services container */}
                         <div className="grid gap-7 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
                              {/* responsive_design div starts */}
                              <div>
                                   <img src={design} alt="" className='w-10 h-10 mb-4' />
                                   <h1 className='text-slate-800 text-xl font-semibold mb-2'>Responsive Design</h1>
                                   <p className='text-gray-500 text-sm'>Bringing your vision to life with the latest technology and design trends.</p>
                              </div>

                              {/* full stack development div starts */}
                              <div>
                                   <img src={development} alt="" className='w-10 h-10 mb-4' />
                                   <h1 className='text-slate-800 text-xl font-semibold mb-2'>Full Stack Development</h1>
                                   <p className='text-gray-500 text-sm'>Bringing your vision to life with the latest technology and design trends.</p>
                              </div>

                              {/* database management div starts */}
                              <div>
                                   <img src={database} alt="" className='w-10 h-10 mb-4' />
                                   <h1 className='text-slate-800 text-xl font-semibold mb-2'>Database Management</h1>
                                   <p className='text-gray-500 text-sm'>Bringing your vision to life with the latest technology and design trends.</p>
                              </div>

                              {/* debugging div starts */}
                              <div>
                                   <img src={debug} alt="" className='w-10 h-10 mb-4' />
                                   <h1 className='text-slate-800 text-xl font-semibold mb-2'>Debugging</h1>
                                   <p className='text-gray-500 text-sm'>Bringing your vision to life with the latest technology and design trends.</p>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     )
};

export default Skills;