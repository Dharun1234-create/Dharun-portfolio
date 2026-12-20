import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'build' && (
          <g transform="translate(205 46)" fill="none" stroke={a}>
            <path d="M18 148 V52 L72 22 L126 52 V148" strokeWidth="2.2" strokeOpacity="0.9" />
            <path d="M0 148 H156" strokeWidth="2" strokeOpacity="0.7" />
            <rect x="40" y="68" width="24" height="24" rx="3" strokeWidth="1.6" strokeOpacity="0.75" />
            <rect x="80" y="68" width="24" height="24" rx="3" strokeWidth="1.6" strokeOpacity="0.75" />
            <rect x="58" y="108" width="28" height="40" rx="3" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="142" x2="142" y1="30" y2="138" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.5" />
            <line x1="136" x2="148" y1="30" y2="30" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="136" x2="148" y1="138" y2="138" strokeWidth="1.5" strokeOpacity="0.7" />
          </g>
        )}
        {project.motif === 'records' && (
          <g transform="translate(212 46)" fill="none" stroke={a}>
            <rect x="0" y="0" width="126" height="156" rx="10" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="18" y="22" width="42" height="10" rx="3" fill={a} fillOpacity="0.35" strokeWidth="1.2" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(18 ${50 + i * 24})`}>
                <circle cx="6" cy="6" r="5" strokeWidth="1.5" strokeOpacity={0.45 + i * 0.14} />
                <line x1="20" x2={i % 2 ? 78 : 92} y1="6" y2="6" strokeWidth="2.4" strokeLinecap="round" strokeOpacity={0.35 + i * 0.15} />
              </g>
            ))}
            <path d="M140 24 h22 v108 h-22" strokeWidth="1.4" strokeOpacity="0.45" strokeDasharray="5 5" />
          </g>
        )}
        {project.motif === 'creator' && (
          <g transform="translate(194 48)" fill="none" stroke={a}>
            <rect x="0" y="0" width="176" height="122" rx="10" strokeWidth="2" strokeOpacity="0.85" />
            <line x1="0" x2="176" y1="24" y2="24" strokeWidth="1.4" strokeOpacity="0.55" />
            <circle cx="14" cy="12" r="3" fill={a} fillOpacity="0.8" />
            <circle cx="26" cy="12" r="3" fill={a} fillOpacity="0.5" />
            <circle cx="38" cy="12" r="3" fill={a} fillOpacity="0.3" />
            <rect x="20" y="40" width="84" height="62" rx="8" strokeWidth="1.6" strokeOpacity="0.8" fill={a} fillOpacity="0.12" />
            <polygon points="56,58 56,84 78,71" fill={a} fillOpacity="0.85" stroke="none" />
            <line x1="118" x2="158" y1="48" y2="48" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.85" />
            <line x1="118" x2="152" y1="64" y2="64" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
            <line x1="118" x2="146" y1="78" y2="78" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
            <rect x="118" y="90" width="40" height="12" rx="6" strokeWidth="1.4" strokeOpacity="0.65" />
            <rect x="0" y="138" width="52" height="30" rx="6" strokeWidth="1.4" strokeOpacity="0.5" />
            <rect x="62" y="138" width="52" height="30" rx="6" strokeWidth="1.4" strokeOpacity="0.5" />
            <rect x="124" y="138" width="52" height="30" rx="6" strokeWidth="1.4" strokeOpacity="0.5" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M5 5h6.5c6 0 9.5 4.2 9.5 11S17.5 27 11.5 27H5z" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
