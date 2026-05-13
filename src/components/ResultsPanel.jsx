import { CarbonGauge } from './CarbonGauge'
import { ThresholdList } from './ThresholdList'
import { BreakdownBars } from './BreakdownBars'
import { Recommendations } from './Recommendations'
import { ExportButton } from './ExportButton'

export function ResultsPanel({ project, reference, total, intensity, tier, materials, recommendations, captureRef }) {
  return (
    <aside className="results-column">
      <div className="panel results-panel" ref={captureRef}>
        <div className="section-label">Live results</div>
        <CarbonGauge intensity={intensity} reference={reference} tier={tier} />
        <ThresholdList reference={reference} intensity={intensity} activeTier={tier} />
        <BreakdownBars materials={materials} total={total} />
        <Recommendations recommendations={recommendations} />
      </div>
      <ExportButton
        project={project}
        metrics={{ total, intensity, tier }}
        recommendations={recommendations}
        materials={materials}
        captureRef={captureRef}
      />
    </aside>
  )
}
