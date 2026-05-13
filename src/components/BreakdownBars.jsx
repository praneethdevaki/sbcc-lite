import { formatNumber } from '../utils/carbon'

const colorByCategory = {
  Concrete: '#0f8f6b',
  Steel: '#0ea5a5',
  Glass: '#d99a29',
  Timber: '#2563eb',
  Other: '#7c8794',
}

export function BreakdownBars({ materials, total }) {
  const sorted = [...materials].sort((a, b) => Number(b.quantity) * Number(b.ef) - Number(a.quantity) * Number(a.ef))

  return (
    <div className="mini-panel">
      <div className="section-label">Material breakdown</div>
      <div className="breakdown-list">
        {sorted.map((material) => {
          const carbon = Number(material.quantity) * Number(material.ef)
          const share = total ? (carbon / total) * 100 : 0
          return (
            <div key={material.rowId} className="breakdown-item">
              <div>
                <span>{material.name}</span>
                <b>{formatNumber(share, 1)}%</b>
              </div>
              <div className="bar-track">
                <i style={{ width: `${share}%`, background: colorByCategory[material.category] ?? colorByCategory.Other }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
