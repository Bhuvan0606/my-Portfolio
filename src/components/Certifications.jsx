import React from 'react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import { certificationPlaceholderText } from '../data/certifications';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="06"
          label="CREDENTIALS"
          title="Certifications"
          subtitle="Verified credentials and technical certifications."
        />
        <GlassCard className="p-12 text-center max-w-2xl mx-auto border-white/10">
          <p className="text-text-secondary text-base">{certificationPlaceholderText}</p>
        </GlassCard>
      </div>
    </section>
  );
};

export default Certifications;
