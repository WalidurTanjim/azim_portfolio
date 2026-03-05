const CTA = () => {
     return (
          <section className="container mx-auto px-2 md:px-5 lg:px-8 py-16 bg-white">
               <div className="max-w-6xl mx-auto border-2 border-dashed border-orange-300 rounded-2xl p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                         {/* Left Content */}
                         <div>
                              <h2 className="text-3xl md:text-4xl font-bold mb-4">Transforming Ideas Into Reality</h2>
                              <p className="text-gray-500 mb-6">Contact me today to discuss your project and bring it to life. I build modern web applications that solve real problems.</p>

                              <div className="flex gap-4 flex-wrap">
                                   <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition">Hire Me</button>

                                   <button className="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">About Me</button>
                              </div>
                         </div>

                         {/* Right Image */}
                         <div className="flex justify-center">
                              <img src="/laptop.png" alt="Laptop" className="w-full max-w-md rounded-lg" />
                         </div>
                    </div>
               </div>
          </section>
     )
};

export default CTA;