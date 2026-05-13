import { Lightbulb } from 'lucide-react'
import { formatNumber } from '../utils/carbon'

export function Recommendations({ recommendations }) {
  return (
    <div className="mini-panel">
      <div className="section-label">Recommendations</div>
      <p className="recommendation-context">Based on selected materials, quantities, EF values, building type, and benchmark gap.</p>
      <div className="recommendation-list">
        {!recommendations.length && <p className="empty-state">No recommendations. Project performing well.</p>}
        {recommendations.map((rec) => (
          <article key={rec.id} className="recommendation-card">
            <div className="rec-icon"><Lightbulb size={17} /></div>
            <div>
              <h3>{rec.title}</h3>
              <p>{rec.text}</p>
              {rec.saving ? (
                <small>{formatNumber(rec.saving, 0)} kgCO2e potential saving {rec.savingPct ? `(${rec.savingPct}% of total)` : ''}</small>
              ) : (
                <small>Strategic design guidance</small>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
