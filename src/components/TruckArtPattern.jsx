import React from 'react';

/**
 * Subtle repeating motif inspired by Pakistani truck art / phool-patti
 * (flower-and-leaf) and chamak-patti geometric borders. Line-based so it reads
 * as a delicate cultural texture rather than clip-art. Uses currentColor —
 * set the colour and opacity on the wrapping element.
 *
 * `id` must be unique per instance on a page (pattern ids can't collide).
 */
const TruckArtPattern = ({ className = '', id = 'truckart' }) => (
  <svg
    className={className}
    width="100%"
    height="100%"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
        {/* central four-petal flower */}
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M36 24 C42 30 42 42 36 48 C30 42 30 30 36 24 Z" />
          <path d="M24 36 C30 30 42 30 48 36 C42 42 30 42 24 36 Z" />
          <circle cx="36" cy="36" r="3" />
          {/* diagonal leaf sprigs to the corners */}
          <path d="M12 12 C20 16 24 20 28 28" />
          <path d="M60 12 C52 16 48 20 44 28" />
          <path d="M12 60 C20 56 24 52 28 44" />
          <path d="M60 60 C52 56 48 52 44 44" />
          {/* corner dots (chamak-patti studs) */}
          <circle cx="0" cy="0" r="2" />
          <circle cx="72" cy="0" r="2" />
          <circle cx="0" cy="72" r="2" />
          <circle cx="72" cy="72" r="2" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

export default TruckArtPattern;
