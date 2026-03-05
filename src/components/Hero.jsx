const Hero = () => {
     return (
          <section className="text-center py-20 bg-gray-50">
               <div className="container mx-auto px-2 md:px-5 lg:px-8">
                    <img src="/profile.png" className="w-28 h-28 mx-auto rounded-full mb-6" />

                    <p className="text-gray-500">Hi, I'm Fazle Azim</p>
                    <h1 className="text-4xl md:text-5xl font-bold mt-4">Passionate <span className="text-orange-500">Full-Stack</span> Developer</h1>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">Creating Innovative Web Solutions</h2>

                    <p className="max-w-xl mx-auto mt-5 text-gray-500">Experienced developer creating scalable web applications</p>

                    <button className="mt-6 bg-orange-500 hover:bg-orange-600 active:bg-orange-500 text-white px-6 py-3 rounded-lg">Explore Portfolio</button>
               </div>
          </section>
     )
};

export default Hero;