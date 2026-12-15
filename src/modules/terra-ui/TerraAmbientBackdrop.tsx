import React from 'react';

export const TerraAmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Subtle Futuristic Architectural Grid */}
      <div
        className="absolute inset-0 terra-grid-bg opacity-90"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 70% at 50% 15%, #000 32%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 15%, #000 32%, transparent 100%)',
        }}
      />

      {/* Warm Terracotta Ambient Glow */}
      <div
        className="absolute -top-40 -right-24 w-[480px] h-[480px] rounded-full blur-3xl terra-ambient-breath"
        style={{
          background: 'radial-gradient(circle, var(--terra-glow) 0%, transparent 72%)',
        }}
      />

      {/* Secondary Olive/Cream Ambient Wash Bottom-Left */}
      <div
        className="hidden md:block absolute -bottom-44 -left-32 w-[420px] h-[420px] rounded-full blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(circle, var(--terra-success-soft) 0%, transparent 70%)',
        }}
      />

      {/* Minimal Retro-Futuristic Orbital Geometry */}
      <svg
        className="hidden lg:block absolute -top-24 right-8 w-[440px] h-[440px] opacity-30"
        viewBox="0 0 440 440"
        fill="none"
      >
        <circle
          cx="220"
          cy="220"
          r="186"
          stroke="var(--terra-accent)"
          strokeWidth="0.75"
          strokeDasharray="3 7"
        />
        <circle
          cx="220"
          cy="220"
          r="134"
          stroke="var(--terra-primary)"
          strokeWidth="0.6"
          strokeOpacity="0.55"
        />
        <line
          x1="34"
          y1="220"
          x2="406"
          y2="220"
          stroke="var(--terra-border-strong)"
          strokeWidth="0.5"
          strokeDasharray="2 6"
        />
        <circle cx="406" cy="220" r="3.5" fill="var(--terra-primary)" />
        <circle cx="220" cy="86" r="2.5" fill="var(--terra-accent)" />
      </svg>

      {/* Subtle Editorial Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.022] dark:opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};
