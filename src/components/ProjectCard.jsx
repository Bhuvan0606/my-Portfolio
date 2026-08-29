import React from 'react';
import { motion } from 'framer-motion';

export const ProjectCard = ({ project }) => {
  return (
    <div className="bg-bg-card border border-white/10 rounded-2xl p-6">
      <h3 className="text-lg font-bold text-white">{project.title}</h3>
      <p className="text-text-secondary text-sm mt-2">{project.description}</p>
    </div>
  );
};

export default ProjectCard;
