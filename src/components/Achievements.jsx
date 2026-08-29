import React from 'react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import { achievementPlaceholderText } from '../data/achievements';

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative bg-bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="07"
          label="ACHIEVEMENTS"
          title="Achievements"
          subtitle="Milestones and recognitions."
        />
        <GlassCard className="p-12 text-center max-w-2xl mx-auto border-white/10">
          <p className="text-text-secondary text-base">{achievementPlaceholderText}</p>
        </GlassCard>
      </div>
    </section>
  );
};

export default Achievements;
