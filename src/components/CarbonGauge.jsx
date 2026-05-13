import { formatNumber } from '../utils/carbon'

function polarToCartesian(cx, cy, r, angle) {
  const radians = (angle * Math.PI) / 180
  return {
    x: cx + r * Math.cos(radians),
    y: cy - r * Math.sin(radians),
  }
}

function arcPath(startAngle, endAngle) {
  const start = polarToCartesian(110, 100, 80, startAngle)
  const end = polarToCartesian(110, 100, 80, endAngle)
  const largeArc = Math.abs(startAngle - endAngle) > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A 80 80 0 ${largeArc} 1 ${end.x} ${end.y}`
}

export function CarbonGauge({ intensity, reference, tier }) {
  const ratio = intensity === null ? 0 : Math.min(intensity / (reference * 1.5), 1)
  const angle = 180 - ratio * 180
  const needle = polarToCartesian(110, 100, 80, angle)
  const progressColor = tier.color

  return (
    <div className="gauge-card">
      <svg viewBox="0 0 220 132" className="gauge" role="img" aria-label="Carbon intensity gauge">
        <path d={arcPath(180, 0)} className="gauge-track" />
        <path d={arcPath(180, angle)} className="gauge-progress" style={{ stroke: progressColor }} />
        {[0.7, 0.9, 1].map((tick) => {
          const tickAngle = 180 - (tick / 1.5) * 180
          const outer = polarToCartesian(110, 100, 85, tickAngle)
          const inner = polarToCartesian(110, 100, 73, tickAngle)
          return <line key={tick} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} className="gauge-tick" />
        })}
        <circle
          className="gauge-dot"
          cx="0"
          cy="0"
          r="7"
          style={{
            fill: progressColor,
            transform: `translate(${needle.x}px, ${needle.y}px)`,
            transition: 'transform 0.6s ease, fill 0.3s ease',
          }}
        />
      </svg>
      <div className="gauge-readout">
        <strong style={{ color: progressColor }}>{intensity === null ? '-' : formatNumber(intensity, 1)}</strong>
        <span>kgCO2e / m2</span>
        <b>{tier.tier}</b>
      </div>
    </div>
  )
}
