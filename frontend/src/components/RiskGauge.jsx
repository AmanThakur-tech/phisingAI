import { useEffect, useRef } from 'react';

export default function RiskGauge({ score = 50 }) {
  const canvasRef = useRef(null);

  const getColor = (s) => {
    if (s < 30) return '#00ff88';
    if (s < 60) return '#ffcc00';
    return '#ff4444';
  };

  const getLabel = (s) => {
    if (s < 20) return 'EXCELLENT';
    if (s < 40) return 'GOOD';
    if (s < 60) return 'MODERATE';
    if (s < 80) return 'HIGH RISK';
    return 'CRITICAL';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H * 0.72;
    const r = W * 0.38;

    ctx.clearRect(0, 0, W, H);

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Colored arc gradient
    const startAngle = Math.PI;
    const endAngle = startAngle + (score / 100) * Math.PI;

    const gradient = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    gradient.addColorStop(0, '#00ff88');
    gradient.addColorStop(0.5, '#ffcc00');
    gradient.addColorStop(1, '#ff4444');

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Glow effect
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = getColor(score) + '44';
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Tick marks
    for (let i = 0; i <= 10; i++) {
      const angle = Math.PI + (i / 10) * Math.PI;
      const inner = r - 28;
      const outer = r - 12;
      const x1 = cx + Math.cos(angle) * inner;
      const y1 = cy + Math.sin(angle) * inner;
      const x2 = cx + Math.cos(angle) * outer;
      const y2 = cy + Math.sin(angle) * outer;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = i % 5 === 0 ? 2 : 1;
      ctx.stroke();
    }

    // Needle
    const needleAngle = Math.PI + (score / 100) * Math.PI;
    const needleLen = r - 35;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAngle);
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(needleLen, 0);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, 2 * Math.PI);
    ctx.fillStyle = '#050b18';
    ctx.fill();

    // Score text
    ctx.font = 'bold 42px "Courier New", monospace';
    ctx.fillStyle = getColor(score);
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(score), cx, cy - 14);

    ctx.font = '11px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillText('RISK SCORE', cx, cy + 4);

    // Label
    ctx.font = 'bold 13px monospace';
    ctx.fillStyle = getColor(score);
    ctx.fillText(getLabel(score), cx, cy + 26);

    // Min/Max labels
    ctx.font = '10px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.textAlign = 'left';
    ctx.fillText('0', cx - r + 2, cy + 18);
    ctx.textAlign = 'right';
    ctx.fillText('100', cx + r - 2, cy + 18);
  }, [score]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <canvas
        ref={canvasRef}
        width={280}
        height={170}
        style={{ maxWidth: '100%' }}
      />
    </div>
  );
}
