import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const SocialIcon = ({
  name = "Contact",
  url = "#",
  icon = "Mail",
  size = "md",
  className = ""
}) => {
  const iconMap = {
    Mail: Mail,
    Phone: Phone,
    MapPin: MapPin,
    ExternalLink: ExternalLink
  };

  const IconComponent = iconMap[icon] || Mail;

  const sizeClasses = {
    sm: "w-8 h-8 p-1.5",
    md: "w-10 h-10 p-2.5",
    lg: "w-12 h-12 p-3"
  };

  const isClickable = url && url !== '#';

  if (!isClickable) {
    return (
      <div
        aria-label={name}
        title={name}
        className={`inline-flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-text-secondary ${sizeClasses[size] || sizeClasses.md} ${className}`}
      >
        <IconComponent className="w-full h-full text-accent-blue" />
      </div>
    );
  }

  return (
    <motion.a
      href={url}
      aria-label={name}
      title={name}
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-accent-blue/50 text-text-secondary hover:text-white transition-colors duration-200 shadow-glass ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      <IconComponent className="w-full h-full" />
    </motion.a>
  );
};

export default SocialIcon;
