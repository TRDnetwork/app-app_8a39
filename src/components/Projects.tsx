import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'TaskFlow',
    description: 'A minimalist task management app built with React and Supabase.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=TaskFlow',
    imageAlt: 'TaskFlow project screenshot'
  },
  {
    title: 'BudgetWise',
    description: 'Personal finance dashboard with real-time analytics and export tools.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=BudgetWise',
    imageAlt: 'BudgetWise project screenshot'
  },
  {
    title: 'NoteCraft',
    description: 'Markdown-powered note-taking app with cloud sync and tagging.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=NoteCraft',
    imageAlt: 'NoteCraft project screenshot'
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      role="region"
      aria-labelledby="projects-heading"
      className="py-16"
    >
      <h2 id="projects-heading" className="text-3xl font-medium text-text mb-10 text-center">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            imgSrc={project.imgSrc}
            imageAlt={project.imageAlt}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;

---