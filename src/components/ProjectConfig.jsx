import { BENCHMARK_NOTE, BUILDING_TYPES } from '../data/thresholds'
import { formatNumber } from '../utils/carbon'

export function ProjectConfig({ project, onChange, reference }) {
  return (
    <section className="panel project-panel">
      <div className="section-label">Project setup</div>
      <div className="field-grid">
        <label className="field field-wide">
          <span>Project name</span>
          <input
            value={project.name}
            maxLength={80}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder="New Project"
          />
        </label>
        <label className="field">
          <span>Building type</span>
          <select value={project.buildingType} onChange={(event) => onChange({ buildingType: event.target.value })}>
            {Object.values(BUILDING_TYPES).map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Gross floor area</span>
          <div className="unit-input">
            <input
              type="number"
              min="1"
              max="999999"
              value={project.gfa}
              onChange={(event) => onChange({ gfa: Number(event.target.value) || 0 })}
            />
            <b>m2</b>
          </div>
        </label>
      </div>
      <div className="benchmark-strip">
        <span>Reference value</span>
        <strong>{formatNumber(reference, 0)} kgCO2e/m2</strong>
        <small>{BENCHMARK_NOTE}</small>
      </div>
    </section>
  )
}
