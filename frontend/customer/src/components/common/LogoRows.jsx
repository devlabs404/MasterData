import React, { useId } from 'react';

// Fit two waves into one repeat. Skew each letter along the slope so its
// vertical strokes stay upright while the baseline curves.
const lettering = 'sroprontaveechai';
const tileWidth = 880;
const rowHeight = 55;
const widths = [48, 40, 56, 55, 40, 56, 54, 38, 52, 52, 54, 54, 49, 55, 52, 26];
const scale = tileWidth / widths.reduce((sum, width) => sum + width, 0);
const frequency = 4 * Math.PI / tileWidth;
const amplitude = 15;
let offset = 0;
const letters = Array.from(lettering, (character, index) => {
  const width = widths[index] * scale;
  const x = offset + width / 2;
  offset += width;
  const y = amplitude * Math.sin(frequency * x);
  const slope = amplitude * frequency * Math.cos(frequency * x);
  return { character, width, transform: `matrix(1 ${slope} 0 1 ${x} ${y})` };
});

export function LogoRows({ className }) {
  const id = useId().replace(/[^A-Za-z0-9]/g, '');
  const rowId = `login-row-${id}`;
  const patternId = `login-pattern-${id}`;

  return <svg className={className} aria-hidden="true" focusable="false">
    <defs>
      <g id={rowId} fontFamily="Arial, sans-serif" fontSize="58" fontWeight="bold" textAnchor="middle">
        {letters.map(({ character, width, transform }, index) =>
          <text key={index} transform={transform} textLength={width} lengthAdjust="spacingAndGlyphs">{character}</text>
        )}
      </g>
      <pattern id={patternId} width={tileWidth} height="250" patternUnits="userSpaceOnUse">
        {[0, 1, 2, 3].map(row => {
          const outline = row % 2 === 1;
          return <use key={row} href={`#${rowId}`} y={60 + row * rowHeight}
            fill={outline ? 'none' : '#fff'} stroke={outline ? '#fff' : 'none'} strokeWidth="1.35" />;
        })}
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${patternId})`} />
  </svg>;
}
