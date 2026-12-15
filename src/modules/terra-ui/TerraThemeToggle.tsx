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
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={darkMode ? 'Tukar ke Light Mode' : 'Tukar ke Night Mode'}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer"
      style={{
        backgroundColor: 'var(--terra-surface-2)',
        borderColor: 'var(--terra-border)',
        color: 'var(--terra-text)',
      }}
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300"
        style={{
          background: 'var(--terra-grad-primary)',
          color: '#FFFFFF',
          transform: darkMode ? 'rotate(180deg)' : 'rotate(0deg)',
        }}
      >
        {darkMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
      </span>
      <span>{darkMode ? 'Night Mode' : 'Light Mode'}</span>
    </button>
  );
};
