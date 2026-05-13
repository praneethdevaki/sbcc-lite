import { useState } from 'react'
import { Download } from 'lucide-react'
import { exportSummaryPdf } from '../utils/pdfExport'

export function ExportButton({ project, metrics, recommendations, materials, captureRef }) {
  const [status, setStatus] = useState('idle')

  const onExport = async () => {
    try {
      setStatus('working')
      await exportSummaryPdf({
        project,
        metrics,
        recommendations,
        materials,
        target: captureRef.current,
      })
      setStatus('done')
      window.setTimeout(() => setStatus('idle'), 1600)
    } catch (error) {
      console.error('PDF export failed', error)
      setStatus('error')
    }
  }

  return (
    <button className={`export-button ${status === 'error' ? 'export-error' : ''}`} type="button" onClick={onExport} disabled={status === 'working'}>
      <Download size={18} />
      {status === 'working' ? 'Creating PDF...' : status === 'done' ? 'PDF created' : status === 'error' ? 'Try export again' : 'Export PDF'}
    </button>
  )
}
