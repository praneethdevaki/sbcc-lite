import { jsPDF } from 'jspdf'
import { BENCHMARK_NOTE } from '../data/thresholds'
import { formatNumber } from './carbon'

function safeFileName(name) {
  return (name || 'Project').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-|-$/g, '') || 'Project'
}

function writeWrapped(pdf, text, x, y, width, lineHeight = 11) {
  const lines = pdf.splitTextToSize(String(text), width)
  pdf.text(lines, x, y)
  return y + lines.length * lineHeight
}

function drawLabelValue(pdf, label, value, x, y) {
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(96, 112, 106)
  pdf.setFontSize(9)
  pdf.text(label, x, y)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(27, 36, 32)
  pdf.setFontSize(13)
  pdf.text(value, x, y + 17)
}

export function exportSummaryPdf({ project, metrics, recommendations, materials }) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const margin = 40
  const contentWidth = pageWidth - margin * 2
  let y = 44

  pdf.setFillColor(247, 248, 244)
  pdf.rect(0, 0, pageWidth, pdf.internal.pageSize.getHeight(), 'F')

  pdf.setTextColor(15, 111, 79)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(8)
  pdf.text('SINGAPORE BUILDING CARBON TOOL', margin, y)

  y += 26
  pdf.setTextColor(27, 36, 32)
  pdf.setFontSize(20)
  pdf.text(`${project.name || 'Project'} Carbon Summary`, margin, y)

  y += 28
  pdf.setDrawColor(215, 222, 212)
  pdf.line(margin, y, pageWidth - margin, y)
  y += 26

  drawLabelValue(pdf, 'Building type', project.buildingLabel, margin, y)
  drawLabelValue(pdf, 'Gross floor area', `${formatNumber(Number(project.gfa), 0)} m2`, margin + 170, y)
  drawLabelValue(pdf, 'Green Mark tier', metrics.tier.tier, margin + 340, y)

  y += 56
  drawLabelValue(pdf, 'Total embodied carbon', `${formatNumber(metrics.total, 0)} kgCO2e`, margin, y)
  drawLabelValue(
    pdf,
    'Carbon intensity',
    `${metrics.intensity === null ? '-' : formatNumber(metrics.intensity, 1)} kgCO2e/m2`,
    margin + 260,
    y,
  )

  y += 62
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(15, 111, 79)
  pdf.setFontSize(11)
  pdf.text('MATERIALS INVENTORY', margin, y)
  y += 18

  pdf.setFillColor(232, 240, 235)
  pdf.roundedRect(margin, y, contentWidth, 24, 5, 5, 'F')
  pdf.setTextColor(96, 112, 106)
  pdf.setFontSize(8)
  pdf.text('MATERIAL', margin + 10, y + 15)
  pdf.text('QTY', margin + 286, y + 15)
  pdf.text('UNIT', margin + 342, y + 15)
  pdf.text('EF', margin + 400, y + 15)
  pdf.text('TOTAL', margin + 470, y + 15)
  y += 34

  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(27, 36, 32)
  materials.slice(0, 10).forEach((material) => {
    const total = Number(material.quantity) * Number(material.ef)
    pdf.text(String(material.name).slice(0, 44), margin + 10, y)
    pdf.text(formatNumber(Number(material.quantity), 1), margin + 286, y)
    pdf.text(material.unit, margin + 342, y)
    pdf.text(formatNumber(Number(material.ef), 1), margin + 400, y)
    pdf.text(formatNumber(total, 0), margin + 470, y)
    y += 18
  })

  y += 18
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(15, 111, 79)
  pdf.setFontSize(11)
  pdf.text('TOP RECOMMENDATIONS', margin, y)
  y += 20

  pdf.setTextColor(27, 36, 32)
  recommendations.slice(0, 3).forEach((rec, index) => {
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(10)
    pdf.text(`${index + 1}. ${rec.title}`, margin, y)
    y += 14
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    y = writeWrapped(pdf, rec.text, margin, y, contentWidth)
    if (rec.saving) {
      pdf.setTextColor(15, 111, 79)
      pdf.text(`${formatNumber(rec.saving, 0)} kgCO2e potential saving (${rec.savingPct}% of total)`, margin, y + 3)
      pdf.setTextColor(27, 36, 32)
      y += 19
    } else {
      y += 8
    }
  })

  y = Math.max(y + 14, 742)
  pdf.setDrawColor(215, 222, 212)
  pdf.line(margin, y, pageWidth - margin, y)
  y += 16
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(96, 112, 106)
  pdf.setFontSize(8)
  pdf.text(BENCHMARK_NOTE, margin, y)

  const blob = pdf.output('blob')
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${safeFileName(project.name)}-CarbonSummary.pdf`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
