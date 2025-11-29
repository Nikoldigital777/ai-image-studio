import React from 'react';

// FIX: Added style prop to allow passing inline styles like aspect-ratio.
const Skeleton: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => {
  return (
    <div className={`relative overflow-hidden bg-white/10 rounded-lg ${className}`} style={style}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shimmer-animation" style={{ animation: 'shimmer 2s infinite linear' }}></div>
    </div>
  );
};

// Add keyframes for shimmer animation in a style tag or your global CSS
// Since we can't use global CSS files, this is a workaround for development
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .shimmer-animation {
      animation: shimmer 2s infinite linear;
    }
  `;
  document.head.appendChild(style);
}

export default Skeleton;
