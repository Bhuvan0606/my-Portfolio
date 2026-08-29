import React from 'react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import { projectPlaceholderText } from '../data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="04"
          label="PROJECTS"
          title="Technical Projects"
          subtitle="Engineering and academic technical implementations."
        />
        <GlassCard className="p-12 text-center max-w-2xl mx-auto border-white/10">
          <p className="text-text-secondary text-base">{projectPlaceholderText}</p>
        </GlassCard>
      </div>
    </section>
  );
};

export default Projects;
