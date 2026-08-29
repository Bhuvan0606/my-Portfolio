import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Laptop, 
  ShieldCheck, 
  Check, 
  Settings, 
  CircuitBoard, 
  Cpu 
} from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import Badge from './ui/Badge';
import { skillCategories } from '../data/skills';

export const Skills = () => {
  const iconMap = {
    Zap: Zap,
    Laptop: Laptop,
    ShieldCheck: ShieldCheck
  };

  const getAccentStyles = (accent) => {
    switch (accent) {
      case 'cyan':
        return {
          iconColor: 'text-accent-cyan',
          bgColor: 'bg-accent-cyan/10',
          borderColor: 'border-accent-cyan/30',
          badgeVariant: 'cyan',
          glow: 'blue'
        };
      case 'emerald':
        return {
          iconColor: 'text-emerald-400',
          bgColor: 'bg-emerald-500/10',
          borderColor: 'border-emerald-500/30',
          badgeVariant: 'emerald',
          glow: 'blue'
        };
      case 'blue':
      default:
        return {
          iconColor: 'text-accent-blue',
          bgColor: 'bg-accent-blue/10',
          borderColor: 'border-accent-blue/30',
          badgeVariant: 'blue',
          glow: 'blue'
        };
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          number="04"
          label="SKILLS"
          title="Technical Skills & Competencies"
          subtitle="Core engineering fundamentals, practical maintenance capabilities, computer tools, and professional strengths."
        />

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = iconMap[cat.icon] || Zap;
            const accent = getAccentStyles(cat.accent);

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <GlassCard
                  hover={true}
                  glow={accent.glow}
                  padding="p-6 sm:p-7"
                  className="h-full flex flex-col justify-between border-white/10 group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-white/10">
                      <div className={`p-2.5 rounded-xl ${accent.bgColor} ${accent.iconColor} border ${accent.borderColor} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white tracking-wide">
                          {cat.title}
                        </h3>
                        <span className="text-[11px] font-mono text-text-muted">
                          {cat.skills.length} competencies
                        </span>
                      </div>
                    </div>

                    {/* Skill Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {cat.skills.map((skillName, sIdx) => (
                        <Badge
                          key={sIdx}
                          variant={accent.badgeVariant}
                          size="md"
                          className="hover:scale-105 transition-transform"
                        >
                          <Check className="w-3 h-3 opacity-70" />
                          <span>{skillName}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Subtle footer */}
                  <div className="mt-6 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-text-muted">
                    <span>DOMAIN</span>
                    <span className="text-slate-300 font-semibold">{cat.title.toUpperCase()}</span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
