import { useEffect, useState } from "react"
import ProjectCard from "./ProjectCard";

const Projects = () => {
     const [projects,setProjects] = useState([])

     useEffect(()=>{

     fetch("/projects.json")
          .then(res=>res.json())
          .then(data=>setProjects(data))

     },[])

     return (
          <section className="py-20 bg-gray-50">

               <div className="container mx-auto px-2 md:px-5 lg:px-8">
                    <h2 className="text-3xl font-bold text-center">My <span className="text-orange-500">Development Work</span></h2>

                    <p className="text-center text-gray-500 mt-3">Diverse Range of Projects</p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                         {projects.map(project=>(
                              <ProjectCard
                              key={project.id}
                              project={project}
                              />
                         ))}
                    </div>
               </div>

          </section>
     )
};

export default Projects;