import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', as: Component = 'div', style }) => {
  return (
    <Component className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg ${className}`} style={style}>
      {children}
    </Component>
  );
};

export default GlassCard;