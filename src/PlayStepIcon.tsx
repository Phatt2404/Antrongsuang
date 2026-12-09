const artwork = [
  <><path d="m10 16-5 2 5 19m28-21 5 2-5 19"/><rect x="12" y="6" width="24" height="36" rx="3"/><path d="M18 22v-4a6 6 0 0 1 12 0v4M17 22c4-2 10-2 14 0m-13 0v2a6 6 0 0 0 12 0v-2M16 38v-2c0-3 3-5 5-5l3 4 3-4c2 0 5 2 5 5v2"/></>,
  <path d="m5 15 12-5 13 5 13-5v25l-13 5-13-5-12 5zM17 10v25m13-20v25"/>,
  <><path d="M17 27c-4 1-8 4-12 3 3-3 4-7 4-12-5 0-5-7 0-8 10-2 17 0 25-3 5-2 8 5 3 7l-2 1v4M9 18v-3m6 1h13m-13 5h8"/><path d="M42 27c4-1 3-7-1-6-6 2-12 1-18 3-3 1-4 3-4 6v3c0 2 2 4 5 4h10l-1 5c5-2 9-5 9-9v-6Zm-17 3h12"/></>,
  <><path d="M31 18c0-5 1-7 3-10H12c-5 0-7 8-2 8h2m0-8c4 6-2 19-3 27-1 5 2 7 5 7h16c3 0 5-2 5-4M14 42c2-1 2-4 1-5h9m-6-21h9m-10 6h7m-9 6h5"/><circle cx="32" cy="28" r="7"/><path d="m37 33 6 7"/></>,
  <><path d="m20 16-8 14m24 0-8-14M16 35h16"/><circle cx="24" cy="11" r="6"/><circle cx="10" cy="35" r="6"/><circle cx="38" cy="35" r="6"/></>,
  <><path d="M18 27c2-5 1-8-2-11-4-5 0-11 8-11s12 6 8 11c-3 3-4 6-2 11M7 41v-7c0-4 3-7 7-7h20c4 0 7 3 7 7v7z"/><path d="M13 34h22"/></>,
];

export function PlayStepIcon({ step }: { step: number }) {
  return <svg className="play-step-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{artwork[step]}</svg>;
}
