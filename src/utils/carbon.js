import { BUILDING_TYPES, TIERS } from '../data/thresholds'

export function totalCarbon(materials) {
  return materials.reduce((sum, material) => {
    const quantity = Number(material.quantity) || 0
    const ef = Number(material.ef) || 0
    return sum + quantity * ef
  }, 0)
}

export function carbonIntensity(total, gfa) {
  const area = Number(gfa)
  if (!area || area <= 0) return null
  return total / area
}

export function referenceValue(buildingType) {
  return BUILDING_TYPES[buildingType]?.reference ?? BUILDING_TYPES.nonResidential.reference
}

export function reductionFromReference(intensity, reference) {
  if (intensity === null || !reference) return null
  return ((reference - intensity) / reference) * 100
}

export function greenMarkTier(intensity, reference) {
  if (intensity === null) return { tier: 'Awaiting GFA', color: '#6b7280', reduction: null, id: 'empty' }
  const ratio = intensity / reference
  if (ratio <= 0.7) return { tier: 'Platinum', color: '#047857', reduction: 30, id: 'platinum' }
  if (ratio <= 0.75) return { tier: 'Gold Plus', color: '#0891b2', reduction: 25, id: 'goldPlus' }
  if (ratio <= 0.8) return { tier: 'Gold', color: '#d97706', reduction: 20, id: 'gold' }
  if (ratio <= 0.9) return { tier: 'Certified', color: '#f59e0b', reduction: 10, id: 'certified' }
  if (ratio <= 1) return { tier: 'Near Reference', color: '#ea580c', reduction: 0, id: 'certified' }
  return { tier: 'Above Reference', color: '#dc2626', reduction: null, id: 'certified' }
}

export function thresholdsFor(reference) {
  return TIERS.map((tier) => ({
    ...tier,
    target: reference * tier.ratio,
  }))
}

export function formatNumber(value, digits = 0) {
  if (value === null || Number.isNaN(value)) return '-'
  return new Intl.NumberFormat('en-SG', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)
}

export function formatUnit(unit) {
  const map = { m3: 'm3', m2: 'm2', tonnes: 't', kg: 'kg', pieces: 'pcs' }
  return map[unit] ?? unit
}
