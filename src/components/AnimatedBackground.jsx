import React from 'react';
import {
  Hammer,
  Wrench,
  Paintbrush,
  PaintRoller,
  Ruler,
  HardHat,
  Scissors,
  Truck,
  Drill,
  Brush,
  Shovel,
  Pickaxe,
} from 'lucide-react';

/**
 * Ambient animated background — trade tools drifting behind the app, echoing
 * the workers Contract-kar employs (mistri, painter, plumber, etc).
 * Purely decorative: fixed, non-interactive, sits below all content.
 *
 * Positions are generated as a uniform staggered grid so coverage is even and
 * dense, while per-tile timing/rotation keeps the motion organic.
 */
const ICON_SET = [
  Hammer,
  Paintbrush,
  Wrench,
  PaintRoller,
  Ruler,
  HardHat,
  Scissors,
  Truck,
  Drill,
  Brush,
  Shovel,
  Pickaxe,
];

const COLS = 6;
const ROWS = 6;

// Build a uniform staggered grid once at module load.
const tools = [];
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const i = row * COLS + col;
    const cellW = 100 / COLS;
    const cellH = 100 / ROWS;
    // Brick-style stagger: shift every other row by half a cell.
    const stagger = row % 2 === 0 ? 0 : cellW / 2;
    const left = col * cellW + cellW / 2 + stagger - cellW / 4;
    const top = row * cellH + cellH / 2;

    tools.push({
      Icon: ICON_SET[i % ICON_SET.length],
      top: `${top.toFixed(2)}%`,
      left: `${Math.min(left, 96).toFixed(2)}%`,
      size: 40 + (i % 3) * 8, // 40 / 48 / 56
      rot: ((i * 47) % 40) - 20, // -20deg .. +19deg
      dur: 5 + (i % 4), // 5s .. 8s (faster)
      delay: (i % 6) * 0.3, // 0 .. 1.5s
      color: i % 3 === 0 ? 'text-secondary' : 'text-primary',
      opacity: 0.08 + (i % 2) * 0.02, // 0.08 / 0.10
    });
  }
}

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {tools.map(({ Icon, top, left, size, rot, dur, delay, color, opacity }, i) => (
        <div
          key={i}
          className={`absolute animate-float-tool ${color}`}
          style={{
            top,
            left,
            opacity,
            '--rot': `${rot}deg`,
            animationDuration: `${dur}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <Icon style={{ width: size, height: size }} strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
};

export default AnimatedBackground;
