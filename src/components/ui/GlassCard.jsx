import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({
  children,
  className = "",
  hover = true,
  glow = null, // 'blue', 'purple', 'amber', null
  padding = "p-6 md:p-8",
  onClick = null,
  ...props
}) => {
  const glowStyles = {
    blue: "hover:border-accent-blue/40 hover:shadow-neon-blue",
    purple: "hover:border-accent-purple/40 hover:shadow-neon-purple",
    amber: "hover:border-accent-amber/40 hover:shadow-neon-amber",
  };

  const hoverClass = hover
    ? `transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] ${glow ? glowStyles[glow] : 'hover:border-white/20'}`
    : '';

  return (
    <motion.div
      onClick={onClick}
      className={`relative bg-bg-card backdrop-blur-xl border border-border-subtle rounded-2xl ${padding} ${hoverClass} shadow-glass ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
