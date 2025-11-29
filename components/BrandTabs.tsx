import React from 'react';
import type { Brand } from '../types';

interface BrandTabsProps {
  brands: Brand[];
  selectedBrandId: number;
  onBrandChange: (id: number) => void;
}

const BrandTabs: React.FC<BrandTabsProps> = ({ brands, selectedBrandId, onBrandChange }) => {
  return (
    <div className="flex items-center space-x-2 border-b border-white/10 px-4">
      {brands.map(brand => {
        const isActive = brand.id === selectedBrandId;
        const imageCount = brand.generations.reduce((sum, gen) => sum + gen.images.length, 0);
        
        return (
          <button
            key={brand.id}
            onClick={() => onBrandChange(brand.id)}
            className={`px-4 py-3 font-medium transition-all duration-300 border-b-2 text-sm md:text-base ${
              isActive
                ? 'text-white'
                : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'
            }`}
            style={{
                borderColor: isActive ? brand.color : 'transparent',
            }}
          >
            <span
                className="mr-2 inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: brand.color }}
            ></span>
            <span>{brand.name}</span>
            <span className="ml-2 font-mono text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
              {imageCount}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BrandTabs;
