import React from 'react';

// Renders a compact diagram for a practice question based on diagram.type:
//  - 'estimate': operands -> roundedOperands combined with an operation, ending in "?"
//  - 'gauge': a semicircular reasonableness gauge comparing estimate vs exact
//  - 'percent': a bill amount rounded, then multiplied by a percent, ending in "?"
export const EstimationDiagramSVG = ({ diagram, size = 320 }) => {
  if (!diagram) return null;
  const { type = 'estimate' } = diagram;

  const badge = (x, y, label, color, w = 72) => (
    <g transform={`translate(${x}, ${y})`} key={`${x}-${y}-${label}`}>
      <rect x={-w / 2} y="-18" width={w} height="36" rx="9" fill="#161129" stroke={color} strokeWidth="3" />
      <text x="0" y="7" textAnchor="middle" fill="#F3F4F6" fontSize="15" fontWeight="900" fontFamily="Outfit, sans-serif">{label}</text>
    </g>
  );

  if (type === 'gauge') {
    const { estimate = 100, exact = 100 } = diagram;
    const ratio = Math.max(0, Math.min(2, exact / (estimate || 1)));
    // Map ratio [0..2] to needle angle [-90..90] degrees (0=too low, 1=reasonable center, 2=too high)
    const needleDeg = (ratio - 1) * 90;
    const cx = 150, cy = 175, r = 118;
    const rad = (needleDeg - 90) * (Math.PI / 180);
    const nx = cx + r * 0.82 * Math.cos(rad);
    const ny = cy + r * 0.82 * Math.sin(rad);

    return (
      <svg viewBox="0 0 300 240" className="w-full h-full max-w-[340px] select-none">
        <path d="M 32 175 A 118 118 0 0 1 268 175" fill="none" stroke="#EF4444" strokeWidth="20" strokeLinecap="round" opacity="0.35" />
        <path d="M 95 175 A 118 118 0 0 1 205 175" fill="none" stroke="#10B981" strokeWidth="20" opacity="0.55"
          transform="rotate(0)" />
        <path d={`M ${cx + r * Math.cos((-90 - 35) * Math.PI / 180)} ${cy + r * Math.sin((-90 - 35) * Math.PI / 180)}
                  A ${r} ${r} 0 0 1 ${cx + r * Math.cos((-90 + 35) * Math.PI / 180)} ${cy + r * Math.sin((-90 + 35) * Math.PI / 180)}`}
          fill="none" stroke="#10B981" strokeWidth="20" strokeLinecap="round" />
        <text x="40" y="205" fontSize="11" fontWeight="900" fill="#EF4444">TOO LOW</text>
        <text x="130" y="60" fontSize="11" fontWeight="900" fill="#10B981">REASONABLE</text>
        <text x="215" y="205" fontSize="11" fontWeight="900" fill="#EF4444">TOO HIGH</text>
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FFB800" strokeWidth="6" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="10" fill="#F3F4F6" stroke="#8B5CF6" strokeWidth="4" />
        {badge(90, 225, `≈ ${estimate}`, '#06B6D4', 84)}
        {badge(210, 225, `${exact}`, '#F59E0B', 84)}
      </svg>
    );
  }

  if (type === 'percent') {
    const { base = 50, percent = 20, roundedBase = 50 } = diagram;
    return (
      <svg viewBox="0 0 300 240" className="w-full h-full max-w-[340px] select-none">
        {badge(60, 60, `$${base}`, '#06B6D4', 88)}
        <text x="110" y="66" fontSize="20" fill="#A78BFA" fontWeight="900">→</text>
        {badge(200, 60, `≈ $${roundedBase}`, '#FFB800', 100)}
        <text x="150" y="130" textAnchor="middle" fontSize="18" fill="#A78BFA" fontWeight="900">×</text>
        {badge(150, 175, `${percent}%`, '#10B981', 84)}
        <text x="150" y="215" textAnchor="middle" fontSize="18" fill="#A78BFA" fontWeight="900">=</text>
        {badge(150, 235, '?', '#EF4444', 60)}
      </svg>
    );
  }

  // Default: 'estimate' — chain of operands rounded then combined
  const operands = diagram.operands || [12, 8];
  const roundedOperands = diagram.roundedOperands || operands;
  const operation = diagram.operation || '+';
  const opSymbolFor = (op) => (op === '×' ? '×' : op === '÷' ? '÷' : op === '-' ? '−' : op === '×+' ? '×  then  +' : op === '×-' ? '×  then  −' : op);
  const colors = ['#06B6D4', '#F59E0B', '#EC4899', '#10B981'];

  const rowH = 58;
  const startY = 40;
  const viewH = Math.max(240, startY + operands.length * rowH + 60);

  return (
    <svg viewBox={`0 0 300 ${viewH}`} className="w-full h-full max-w-[340px] select-none">
      {operands.map((val, i) => {
        const y = startY + i * rowH;
        const rv = roundedOperands[i];
        return (
          <g key={`op-${i}`}>
            {badge(60, y, `${val}`, colors[i % colors.length], 76)}
            <text x="110" y={y + 6} fontSize="18" fill="#A78BFA" fontWeight="900">→</text>
            {badge(200, y, `${rv}`, '#FFB800', 84)}
            {i < operands.length - 1 && (
              <text x="30" y={y + rowH / 2 + 6} fontSize="16" fill="#F3F4F6" fontWeight="900">
                {operation === '×+' || operation === '×-' ? (i === 0 ? '×' : (operation === '×+' ? '+' : '−')) : opSymbolFor(operation)}
              </text>
            )}
          </g>
        );
      })}
      <text x="150" y={startY + operands.length * rowH + 8} textAnchor="middle" fontSize="16" fill="#A78BFA" fontWeight="900">=</text>
      {badge(150, startY + operands.length * rowH + 40, '?', '#EF4444', 60)}
    </svg>
  );
};

export default EstimationDiagramSVG;
