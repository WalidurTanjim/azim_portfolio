import {LightBulbIcon, PencilSquareIcon, CodeBracketIcon, RocketLaunchIcon } from "@heroicons/react/24/outline";

const processSteps = [
     {
          id: 1,
          icon: LightBulbIcon,
          title: "Requirement Analysis",
          description: "Understanding client requirements and project goals to plan the best solution."
     },
     {
          id: 2,
          icon: PencilSquareIcon,
          title: "Design & Planning",
          description: "Designing user-friendly interfaces and planning the system architecture."
     },
     {
          id: 3,
          icon: CodeBracketIcon,
          title: "Development",
          description: "Building scalable applications using modern technologies and clean code."
     },
     {
          id: 4,
          icon: RocketLaunchIcon,
          title: "Testing & Deployment",
          description: "Testing the application carefully and deploying it to production."
     }
]  

const Process = () => {
     return (
          <section className="py-20 px-6 bg-gray-50">
               {/* Section Title */}
               <div className="text-center max-w-2xl mx-auto mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold">My <span className="text-orange-500">Development Process</span></h2>
                    <p className="text-gray-500 mt-4">A clear workflow I follow to transform ideas into high quality digital products.</p>
               </div>

               {/* Process Steps */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {processSteps.map((step) => {
                         const Icon = step.icon
                         return (
                         <div key={step.id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                              <Icon className="w-10 h-10 text-orange-500 mb-4" />
                              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                              <p className="text-gray-500 text-sm">{step.description}</p>
                         </div>
                         )
                    })}
               </div>
          </section>
     )
};

export default Process;