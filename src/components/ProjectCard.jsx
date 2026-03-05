const ProjectCard = ({ project }) => {
     return (
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
               <img src={project.image} className="mb-4 rounded"/>

               <p className="text-sm text-orange-500">{project.category}</p>
               <h3 className="text-xl font-semibold mt-1">{project.title}</h3>
               <p className="text-gray-500 mt-2 text-sm">{project.description}</p>
               <button className="mt-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-500 text-white px-4 py-2 rounded text-sm">View Project</button>
          </div>
     )
};

export default ProjectCard;