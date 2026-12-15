import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface TerraThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
  variant?: 'default' | 'hero';
}

export const TerraThemeToggle: React.FC<TerraThemeToggleProps> = ({
  darkMode,
  onToggle,
  variant = 'default',
}) => {
  const isHero = variant === 'hero';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={darkMode ? 'Tukar ke Mod Cerah TERRA' : 'Tukar ke Mod Gelap TERRA'}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer"
      style={
        isHero
          ? {
              backgroundColor: 'rgba(255, 252, 246, 0.14)',
              borderColor: 'rgba(255, 252, 246, 0.26)',
              color: '#FFFCF6',
            }
          : {
              backgroundColor: 'var(--terra-surface)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-text)',
            }
      }
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300"
        style={{
          background: isHero ? 'rgba(255, 252, 246, 0.22)' : 'var(--terra-grad-primary)',
          color: '#FFFCF6',
          transform: darkMode ? 'rotate(180deg)' : 'rotate(0deg)',
        }}
      >
        {darkMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
      </span>
      <span>{darkMode ? 'Terra Gelap' : 'Terra Cerah'}</span>
    </button>
  );
};
