import { useMemo, useRef, useState } from 'react'
import { Header } from './components/Header'
import { MaterialsTable } from './components/MaterialsTable'
import { ProjectConfig } from './components/ProjectConfig'
import { ResultsPanel } from './components/ResultsPanel'
import { BUILDING_TYPES } from './data/thresholds'
import { EXAMPLE_MATERIALS } from './data/materials'
import { getRecommendations } from './data/rules'
import { carbonIntensity, greenMarkTier, referenceValue, totalCarbon } from './utils/carbon'

function App() {
  const captureRef = useRef(null)
  const [project, setProject] = useState({
    name: 'Tengah Residential Block A',
    buildingType: 'residential',
    gfa: 5000,
  })
  const [materials, setMaterials] = useState(EXAMPLE_MATERIALS)

  const reference = referenceValue(project.buildingType)
  const total = useMemo(() => totalCarbon(materials), [materials])
  const intensity = useMemo(() => carbonIntensity(total, project.gfa), [total, project.gfa])
  const tier = useMemo(() => greenMarkTier(intensity, reference), [intensity, reference])
  const recommendations = useMemo(
    () => getRecommendations(materials, intensity, reference, project.buildingType, project.gfa),
    [materials, intensity, reference, project.buildingType, project.gfa],
  )

  const buildingLabel = BUILDING_TYPES[project.buildingType]?.label ?? 'Non-Residential'
  const projectForExport = { ...project, buildingLabel }

  const updateProject = (patch) => setProject((current) => ({ ...current, ...patch }))
  const addMaterial = (material) => setMaterials((current) => [...current, material])
  const updateMaterial = (rowId, patch) => {
    setMaterials((current) => current.map((material) => (material.rowId === rowId ? { ...material, ...patch } : material)))
  }
  const deleteMaterial = (rowId) => setMaterials((current) => current.filter((material) => material.rowId !== rowId))

  return (
    <main className="app-shell">
      <Header />
      <div className="workspace-grid">
        <div className="left-column">
          <ProjectConfig project={project} onChange={updateProject} reference={reference} />
          <MaterialsTable
            materials={materials}
            onAdd={addMaterial}
            onUpdate={updateMaterial}
            onDelete={deleteMaterial}
            total={total}
            intensity={intensity}
          />
        </div>
        <ResultsPanel
          project={projectForExport}
          reference={reference}
          total={total}
          intensity={intensity}
          tier={tier}
          materials={materials}
          recommendations={recommendations}
          captureRef={captureRef}
        />
      </div>
    </main>
  )
}

export default App
