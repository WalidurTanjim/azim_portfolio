const Navbar = () => {
     return (
          <div className="container mx-auto px-2 md:px-5 lg:px-8 flex justify-between items-center  py-5 bg-white shadow">

               <div className="flex gap-4 text-gray-600">
                    <span>X</span>
                    <span>in</span>
                    <span>fb</span>
                    <span>gh</span>
               </div>

               <ul className="hidden md:flex gap-8 font-medium">
                    <li>Home</li>
                    <li>My Work</li>
                    <li>Testimonial</li>
                    <li>Blog</li>
                    <li>Contact</li>
               </ul>

               <button className="bg-orange-500 text-white px-5 py-2 rounded-lg">Hire Me</button>

          </div>
     )
};

export default Navbar;