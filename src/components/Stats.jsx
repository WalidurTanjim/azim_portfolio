const Stats = () => {
     return (
          <section className="container mx-auto px-2 md:px-5 lg:px-8 py-20 text-center">
               <h2 className="text-3xl font-bold">Track <span className="text-orange-500">Record of Success</span></h2>

               <div className="grid md:grid-cols-4 gap-8 mt-10">
                    <div>
                         <h3 className="text-4xl font-bold text-orange-500">75+</h3>
                         <p>Projects Completed</p>
                    </div>

                    <div>
                         <h3 className="text-4xl font-bold text-orange-500">95%</h3>
                         <p>Satisfied Clients</p>
                    </div>

                    <div>
                         <h3 className="text-4xl font-bold text-orange-500">4+</h3>
                         <p>Years Experience</p>
                    </div>

                    <div>
                         <h3 className="text-4xl font-bold text-orange-500">200+</h3>
                         <p>Reviews</p>
                    </div>
               </div>
          </section>
     )
};

export default Stats;