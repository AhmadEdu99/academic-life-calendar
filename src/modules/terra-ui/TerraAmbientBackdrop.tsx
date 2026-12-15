import React from 'react';

export const TerraAmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      <div
        className="absolute inset-0 terra-grid-bg opacity-80"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 10%, #000 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 10%, #000 25%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-44 right-0 w-[460px] h-[460px] rounded-full blur-3xl opacity-65"
        style={{
          background: 'radial-gradient(circle, var(--terra-glow) 0%, transparent 70%)',
        }}
      />
      <svg
        className="hidden lg:block absolute -top-24 right-10 w-[380px] h-[380px] opacity-25"
        viewBox="0 0 380 380"
        fill="none"
      >
        <circle cx="190" cy="190" r="160" stroke="var(--terra-accent)" strokeWidth="0.75" strokeDasharray="3 7" />
        <circle cx="190" cy="190" r="112" stroke="var(--terra-primary)" strokeWidth="0.6" strokeOpacity="0.5" />
        <circle cx="350" cy="190" r="3" fill="var(--terra-primary)" />
      </svg>
    </div>
  );
};
