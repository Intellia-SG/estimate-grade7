import React from 'react';

// Renders a compact, zero-clipping diagram for a Play question based on diagram.type:
//  - 'estimate': operands -> roundedOperands combined with operations (or operation), ending in "?"
//  - 'gauge': semicircular reasonableness gauge comparing estimate vs exact
//  - 'percent': bill amount rounded, then multiplied by a percent, ending in "?"
export const EstimationDiagramSVG = ({ diagram }) => {
  if (!diagram) return null;
  const { type = 'estimate' } = diagram;

  const badge = (x, y, label, color, w = 78) => (
    <g transform={`translate(${x}, ${y})`} key={`${x}-${y}-${label}`}>
      <rect x={-w / 2} y="-17" width={w} height="34" rx="9" fill="#161129" stroke={color} strokeWidth="3" />
      <text x="0" y="6" textAnchor="middle" fill="#F3F4F6" fontSize="14" fontWeight="900" fontFamily="Nunito, sans-serif">
        {label}
      </text>
    </g>
  );

  if (type === 'gauge') {
    const { estimate = 100, exact = 100 } = diagram;
    const ratio = Math.max(0, Math.min(2, exact / (estimate || 1)));
    const needleDeg = (ratio - 1) * 90;
    const cx = 150;
    const cy = 170;
    const r = 112;
    const rad = (needleDeg - 90) * (Math.PI / 180);
    const nx = cx + r * 0.82 * Math.cos(rad);
    const ny = cy + r * 0.82 * Math.sin(rad);

    return (
      <svg viewBox="0 0 300 255" className="w-full h-full max-w-[320px] select-none">
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * 0.5} ${cy - r * 0.87}`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="18"
          opacity="0.4"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r * 0.5} ${cy - r * 0.87}`}
          fill="none"
          stroke="#10B981"
          strokeWidth="18"
          opacity="0.7"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx + r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="18"
          opacity="0.4"
          strokeLinecap="round"
        />
        <text x="36" y="196" fontSize="11" fontWeight="900" fill="#FCA5A5">TOO LOW</text>
        <text x="115" y="45" fontSize="11" fontWeight="900" fill="#6EE7B7">REASONABLE</text>
        <text x="210" y="196" fontSize="11" fontWeight="900" fill="#FCA5A5">TOO HIGH</text>
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="10" fill="#F3F4F6" stroke="#8B5CF6" strokeWidth="4" />
        {badge(82, 228, `Est ≈ ${estimate}`, '#06B6D4', 105)}
        {badge(218, 228, `Exact: ${exact}`, '#F59E0B', 105)}
      </svg>
    );
  }

  if (type === 'percent') {
    const { base = 50, percent = 20, roundedBase = 50 } = diagram;
    return (
      <svg viewBox="0 0 300 265" className="w-full h-full max-w-[320px] select-none">
        {badge(65, 45, `$${base}`, '#06B6D4', 92)}
        <text x="122" y="51" fontSize="18" fill="#A78BFA" fontWeight="900">→</text>
        {badge(210, 45, `≈ $${roundedBase}`, '#FACC15', 104)}
        <text x="150" y="106" textAnchor="middle" fontSize="20" fill="#A78BFA" fontWeight="900">×</text>
        {badge(150, 148, `${percent}%`, '#10B981', 88)}
        <text x="150" y="196" textAnchor="middle" fontSize="20" fill="#A78BFA" fontWeight="900">=</text>
        {badge(150, 232, '?', '#EF4444', 68)}
      </svg>
    );
  }

  // 'estimate' — supports single operation, operations array, or target budget
  const operands = diagram.operands || [12, 8];
  const roundedOperands = diagram.roundedOperands || operands;
  const operation = diagram.operation || '+';
  const operations = diagram.operations || null;
  const target = diagram.target || null;
  const colors = ['#06B6D4', '#F59E0B', '#EC4899', '#10B981'];

  const getOpAt = (i) => {
    if (operations && operations[i]) return operations[i];
    if (operation === '×+') return i === 0 ? '×' : '+';
    if (operation === '×-') return i === 0 ? '×' : '−';
    return operation === '-' ? '−' : operation;
  };

  const hasTarget = typeof target === 'number';
  const rowH = 52;
  const startY = hasTarget ? 66 : 36;
  const viewH = Math.max(240, startY + operands.length * rowH + 62);

  return (
    <svg viewBox={`0 0 300 ${viewH}`} className="w-full h-full max-w-[320px] select-none">
      {hasTarget && (
        <g>
          {badge(150, 24, `Budget Target: $${target}`, '#8B5CF6', 190)}
        </g>
      )}
      {operands.map((val, i) => {
        const y = startY + i * rowH;
        const rv = roundedOperands[i];
        return (
          <g key={`op-${i}`}>
            {badge(68, y, hasTarget ? `$${val}` : `${val}`, colors[i % colors.length], 80)}
            <text x="120" y={y + 6} fontSize="18" fill="#A78BFA" fontWeight="900">→</text>
            {badge(212, y, hasTarget ? `$${rv}` : `${rv}`, '#FACC15', 86)}
            {i < operands.length - 1 && (
              <text x="20" y={y + rowH / 2 + 6} fontSize="18" fill="#F3F4F6" fontWeight="900">
                {getOpAt(i)}
              </text>
            )}
          </g>
        );
      })}
      <text x="150" y={startY + operands.length * rowH + 4} textAnchor="middle" fontSize="15" fill="#A78BFA" fontWeight="900">
        {hasTarget ? `Budget $${target} − Sum =` : '='}
      </text>
      {badge(150, startY + operands.length * rowH + 34, '?', '#EF4444', 66)}
    </svg>
  );
};

export default EstimationDiagramSVG;
