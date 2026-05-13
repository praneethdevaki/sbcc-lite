import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { UNITS } from '../data/materials'
import { searchMaterials } from '../utils/fuzzySearch'
import { formatNumber } from '../utils/carbon'
import { convertEmissionFactor } from '../utils/units'

const emptyCustom = { name: '', category: 'Other', quantity: 1, unit: 'tonnes', ef: '', source: 'Custom' }

export function MaterialSearch({ onAdd }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [customMode, setCustomMode] = useState(false)
  const [draft, setDraft] = useState({ quantity: 1 })
  const [custom, setCustom] = useState(emptyCustom)
  const results = useMemo(() => searchMaterials(query), [query])

  const chooseMaterial = (material) => {
    setSelected(material)
    setDraft({ quantity: 1, unit: material.unit })
    setCustomMode(false)
  }

  const addSelected = () => {
    if (!selected || Number(draft.quantity) <= 0) return
    const unit = draft.unit || selected.unit
    const ef = convertEmissionFactor(selected.ef, selected.unit, unit, selected.category)
    onAdd({ ...selected, quantity: Number(draft.quantity), unit, ef, rowId: crypto.randomUUID() })
    setSelected(null)
    setQuery('')
  }

  const addCustom = () => {
    if (!custom.name || Number(custom.quantity) <= 0 || Number(custom.ef) <= 0) return
    onAdd({
      ...custom,
      quantity: Number(custom.quantity),
      ef: Number(custom.ef),
      rowId: crypto.randomUUID(),
      id: `CUS-${Date.now()}`,
    })
    setCustom(emptyCustom)
    setCustomMode(false)
    setQuery('')
  }

  return (
    <div className="material-search">
      <div className="search-box">
        <Search size={18} />
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setSelected(null)
            setCustomMode(false)
          }}
          placeholder="Search materials, e.g. low carbon concrete, steel rebar, aluminium cladding"
        />
      </div>

      {query.length >= 2 && !selected && !customMode && (
        <div className="search-results">
          {results.map((material) => (
            <button key={material.id} type="button" onClick={() => chooseMaterial(material)}>
              <span>
                <strong>{material.name}</strong>
                <small>{material.category} | {material.source}</small>
              </span>
              <b>{formatNumber(material.ef, 1)} / {material.unit}</b>
            </button>
          ))}
          {!results.length && (
            <button type="button" className="custom-trigger" onClick={() => setCustomMode(true)}>
              <Plus size={16} /> Add custom material
            </button>
          )}
        </div>
      )}

      {selected && (
        <div className="staging-row">
          <div>
            <strong>{selected.name}</strong>
            <small>
              EF {formatNumber(convertEmissionFactor(selected.ef, selected.unit, draft.unit || selected.unit, selected.category), 1)} kgCO2e/
              {draft.unit || selected.unit}
            </small>
          </div>
          <input
            type="number"
            min="0"
            step="0.1"
            value={draft.quantity}
            onChange={(event) => setDraft((current) => ({ ...current, quantity: event.target.value }))}
          />
          <select value={draft.unit || selected.unit} onChange={(event) => setDraft((current) => ({ ...current, unit: event.target.value }))}>
            {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
          <button type="button" onClick={addSelected}>
            <Plus size={16} /> Add
          </button>
        </div>
      )}

      {customMode && (
        <div className="custom-grid">
          <input placeholder="Material name" value={custom.name} onChange={(event) => setCustom({ ...custom, name: event.target.value })} />
          <input type="number" min="0" placeholder="Quantity" value={custom.quantity} onChange={(event) => setCustom({ ...custom, quantity: event.target.value })} />
          <select value={custom.unit} onChange={(event) => setCustom({ ...custom, unit: event.target.value })}>
            {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
          <input type="number" min="0" placeholder="EF" value={custom.ef} onChange={(event) => setCustom({ ...custom, ef: event.target.value })} />
          <button type="button" onClick={addCustom}>
            <Plus size={16} /> Add custom
          </button>
        </div>
      )}
    </div>
  )
}
