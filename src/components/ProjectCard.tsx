import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  imageAlt: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, imageAlt }) => {
  return (
    <article className="bg-surface p-6 rounded-lg shadow-sm border border-transparent hover:border-accent transition-colors hover-lift slide-up" role="article">
      <img
        src="/images/project-placeholder.jpg"
        alt={imageAlt}
        loading="lazy"
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
      <p className="text-text-dim">{description}</p>
    </article>
  );
};

export default ProjectCard;