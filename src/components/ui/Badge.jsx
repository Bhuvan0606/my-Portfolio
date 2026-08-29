import React from 'react';

export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const variants = {
    default: 'bg-white/5 text-text-secondary border-white/10 hover:border-white/20',
    blue: 'bg-accent-blue/10 text-accent-blue border-accent-blue/25 hover:bg-accent-blue/15',
    purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/25 hover:bg-accent-purple/15',
    amber: 'bg-accent-amber/10 text-accent-amber border-accent-amber/25 hover:bg-accent-amber/15',
    cyan: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/25 hover:bg-accent-cyan/15',
    emerald: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/25 hover:bg-accent-emerald/15',
    outline: 'bg-transparent text-text-secondary border-white/15 hover:text-white hover:border-white/30',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs sm:text-sm font-medium',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border backdrop-blur-sm transition-colors duration-200 ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
