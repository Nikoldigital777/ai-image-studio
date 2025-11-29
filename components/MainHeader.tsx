import React from 'react';
import SettingsIcon from './icons/SettingsIcon';

const MainHeader: React.FC = () => {
  return (
    <header className="py-4 px-4 md:px-6 w-full">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          🌙 Dream Machine
        </h1>
        <div className="flex items-center space-x-4">
          <button className="p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
              <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default MainHeader;
