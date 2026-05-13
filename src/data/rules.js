import { TIERS } from './thresholds'
import { totalCarbon } from '../utils/carbon'

function pct(value, total) {
  if (!total) return '0.0'
  return ((value / total) * 100).toFixed(1)
}

export function getRecommendations(materials, intensity, reference, buildingType, gfa) {
  const recommendations = []
  const total = totalCarbon(materials)
  const area = Number(gfa) || 0

  const pushSaving = (item) => {
    if (!item.saving || item.saving <= 0) return
    recommendations.push({
      ...item,
      saving: Math.round(item.saving),
      savingPct: pct(item.saving, total),
      priority: item.priority ?? item.saving,
    })
  }

  materials
    .filter((material) => material.category === 'Concrete' && material.ef > 300 && material.unit === 'm3')
    .forEach((material) => {
      pushSaving({
        id: `R01-${material.rowId}`,
        title: '30% GGBS concrete substitution',
        text: `Replace ${material.name} with 30% GGBS mix to reduce EF from ${material.ef} to about 254 kgCO2e/m3.`,
        saving: material.quantity * (material.ef - 254),
      })
      pushSaving({
        id: `R02-${material.rowId}`,
        title: '50% GGBS concrete option',
        text: `A 50% GGBS replacement lowers EF to about 192 kgCO2e/m3. Check C-class suitability and curing time with the structural engineer.`,
        saving: material.quantity * (material.ef - 192),
        priority: material.quantity * (material.ef - 192) - 1,
      })
    })

  materials
    .filter((material) => material.category === 'Steel' && material.ef > 1400 && material.unit === 'tonnes')
    .forEach((material) => {
      pushSaving({
        id: `R03-${material.rowId}`,
        title: 'EAF recycled steel substitution',
        text: `Specify EAF recycled steel at about 510 kgCO2e/t for suitable members instead of ${material.name}.`,
        saving: material.quantity * (material.ef - 510),
      })
    })

  if (intensity !== null && reference) {
    TIERS.forEach((tier) => {
      const target = reference * tier.ratio
      const gap = intensity - target
      if (gap > 0 && gap <= reference * 0.15) {
        const reductionNeeded = gap * area
        const standardConcrete = materials.find((material) => material.category === 'Concrete' && material.unit === 'm3' && material.ef > 0)
        const concreteVolume = standardConcrete ? reductionNeeded / standardConcrete.ef : null
        recommendations.push({
          id: `R04-${tier.id}`,
          title: `Close to ${tier.label}`,
          text: `You are ${gap.toFixed(1)} kgCO2e/m2 away from ${tier.label}. ${
            concreteVolume ? `That is roughly ${Math.ceil(concreteVolume)} m3 of standard concrete equivalent.` : 'Target one high-impact material to close the gap.'
          }`,
          saving: Math.round(reductionNeeded),
          savingPct: pct(reductionNeeded, total),
          priority: 40000 - gap,
        })
      }
    })
  }

  if (intensity !== null && intensity > reference) {
    const overage = ((intensity - reference) / reference) * 100
    recommendations.push({
      id: 'R05-reference',
      title: 'Above reference value',
      text: `This project exceeds the benchmark by ${overage.toFixed(1)}%. Start with concrete volume, steel source, and facade aluminium substitutions.`,
      saving: null,
      savingPct: null,
      priority: 60000,
    })
  }

  materials
    .filter((material) => material.ef > 8000 && material.unit === 'tonnes')
    .forEach((material) => {
      pushSaving({
        id: `R06-${material.rowId}`,
        title: 'Recycled aluminium substitution',
        text: `${material.name} has a very high EF. Recycled aluminium at about 530 kgCO2e/t can remove most of this impact.`,
        saving: material.quantity * (material.ef - 530),
      })
    })

  const hasTimber = materials.some((material) => material.category === 'Timber')
  if (!hasTimber && buildingType === 'residential') {
    recommendations.push({
      id: 'R07-timber',
      title: 'Mass timber opportunity',
      text: 'Consider CLT for suitable non-structural elements. It can reduce reliance on concrete in early residential design options.',
      saving: null,
      savingPct: null,
      priority: 2500,
    })
  }

  if (intensity !== null && intensity <= reference * 0.7) {
    recommendations.push({
      id: 'R08-platinum',
      title: 'Platinum threshold achieved',
      text: 'The project is below the Green Mark Platinum carbon intensity threshold for this demo benchmark.',
      saving: null,
      savingPct: null,
      priority: 1000,
    })
  }

  if (!recommendations.length) return []
  return recommendations.sort((a, b) => b.priority - a.priority).slice(0, 3)
}
