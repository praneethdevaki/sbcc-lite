import { thresholdsFor } from '../utils/carbon'
import { formatNumber } from '../utils/carbon'

export function ThresholdList({ reference, intensity, activeTier }) {
  const thresholds = thresholdsFor(reference)
  return (
    <div className="mini-panel">
      <div className="section-label">Green Mark thresholds</div>
      <div className="threshold-list">
        {thresholds.map((threshold) => {
          const passed = intensity !== null && intensity <= threshold.target
          const active = activeTier.id === threshold.id
          return (
            <div key={threshold.id} className={`threshold-row ${active ? 'active' : ''}`}>
              <span>{threshold.label}</span>
              <strong>{formatNumber(threshold.target, 0)}</strong>
              <b className={passed ? 'pass' : 'fail'}>{passed ? '✓' : '-'}</b>
            </div>
          )
        })}
      </div>
    </div>
  )
}
