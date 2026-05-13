import { Trash2 } from 'lucide-react'
import { UNITS } from '../data/materials'
import { formatNumber } from '../utils/carbon'
import { convertEmissionFactor } from '../utils/units'
import { MaterialSearch } from './MaterialSearch'

export function MaterialsTable({ materials, onAdd, onUpdate, onDelete, total, intensity }) {
  const updateUnit = (material, unit) => {
    onUpdate(material.rowId, {
      unit,
      ef: convertEmissionFactor(material.ef, material.unit, unit, material.category),
    })
  }

  return (
    <section className="panel">
      <div className="section-label">Materials inventory</div>
      <MaterialSearch onAdd={onAdd} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>EF</th>
              <th>Total carbon</th>
              <th>Source</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {!materials.length && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '28px', color: 'var(--muted)', fontStyle: 'italic' }}>
                  No materials added yet. Search above to get started.
                </td>
              </tr>
            )}
            {materials.map((material) => (
              <tr key={material.rowId}>
                <td className="material-name">{material.name}</td>
                <td><span className={`tag tag-${material.category.toLowerCase()}`}>{material.category}</span></td>
                <td>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={material.quantity}
                    onChange={(event) => onUpdate(material.rowId, { quantity: Number(event.target.value) })}
                  />
                </td>
                <td>
                  <select value={material.unit} onChange={(event) => updateUnit(material, event.target.value)}>
                    {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
                  </select>
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={material.ef}
                    onChange={(event) => onUpdate(material.rowId, { ef: Number(event.target.value) })}
                  />
                </td>
                <td className="numeric">{formatNumber(Number(material.quantity) * Number(material.ef), 0)}</td>
                <td>{material.source}</td>
                <td>
                  <button className="icon-button" type="button" aria-label={`Delete ${material.name}`} onClick={() => onDelete(material.rowId)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="totals-row">
        <div>
          <span>Total embodied carbon</span>
          <strong>{formatNumber(total, 0)} kgCO2e</strong>
        </div>
        <div>
          <span>Carbon intensity</span>
          <strong>{intensity === null ? '-' : `${formatNumber(intensity, 1)} kgCO2e/m2`}</strong>
        </div>
      </div>
    </section>
  )
}
