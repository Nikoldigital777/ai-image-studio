import React from 'react';
import type { Brand } from '../types';
import GlassCard from './ui/GlassCard';
import RefreshIcon from './icons/RefreshIcon';

interface HeaderProps {
  balance: number;
  brands: Brand[];
  selectedBrandId: number;
  onBrandChange: (id: number) => void;
  isBalanceLoading: boolean;
  onRefreshBalance: () => void;
}

const Header: React.FC<HeaderProps> = ({ balance, brands, selectedBrandId, onBrandChange, isBalanceLoading, onRefreshBalance }) => {
  return (
    <header className="p-4 md:p-6 w-full">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          AI Image Editor
        </h1>
        <div className="flex items-center space-x-4">
          <GlassCard className="px-4 py-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center space-x-3">
            <span className="text-green-400 font-mono text-lg">${balance.toFixed(2)}</span>
            <button
              onClick={onRefreshBalance}
              disabled={isBalanceLoading}
              className="text-slate-400 hover:text-white disabled:text-slate-600 disabled:cursor-wait transition-colors"
              aria-label="Refresh balance"
            >
              <RefreshIcon className={`w-4 h-4 ${isBalanceLoading ? 'animate-spin' : ''}`} />
            </button>
          </GlassCard>
          
          <div className="relative">
            <select
              value={selectedBrandId}
              onChange={(e) => onBrandChange(parseInt(e.target.value))}
              className="appearance-none bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg px-4 py-2 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 w-48 text-left cursor-pointer"
            >
              {brands.map(brand => (
                <option key={brand.id} value={brand.id} className="bg-slate-800">
                  {/* Fix: Property 'images' does not exist on type 'Brand'. Calculate total images by reducing over generations. */}
                  {brand.name} ({brand.generations.reduce((acc, gen) => acc + gen.images.length, 0)})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;