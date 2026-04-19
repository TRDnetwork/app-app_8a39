import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'TaskFlow',
    description: 'A minimalist task management app built with React and Supabase.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=TaskFlow',
  },
  {
    title: 'BudgetWise',
    description: 'Personal finance dashboard with real-time analytics and export tools.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=BudgetWise',
  },
  {
    title: 'NoteCraft',
    description: 'Markdown-powered note-taking app with cloud sync and tagging.',
    imgSrc: 'https://via.placeholder.com/400x200/faf8f5/1a2e1a?text=NoteCraft',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      role="region"
      aria-labelledby="projects-heading"
      className="py-16 px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 id="projects-heading" className="text-3xl font-medium text-text mb-10 text-center">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                imgSrc={project.imgSrc}
                index={index}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;