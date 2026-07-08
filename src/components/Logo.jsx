import React from 'react';

/**
 * Contract-kar logo mark — "The Bond".
 * Two interlocking rings = two parties (worker + client) coming together on an
 * agreement. Single source of truth for the app icon; the favicon in
 * /public/favicon.svg is kept visually in sync with this mark.
 */
const Logo = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`rounded-lg ${className}`}
      role="img"
      aria-label="Contract-kar logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="14" fill="#005233" />
      {/* left ring */}
      <circle cx="26" cy="32" r="12" fill="none" stroke="#a5f3c5" strokeWidth="5" />
      {/* right ring (drawn on top) */}
      <circle cx="38" cy="32" r="12" fill="none" stroke="#fdaa40" strokeWidth="5" />
      {/* weave: bring the left ring back over the right at the top crossing */}
      <path d="M28.08 20.18 A12 12 0 0 1 35.19 24.29" fill="none" stroke="#a5f3c5" strokeWidth="5" />
    </svg>
  );
};

export default Logo;
