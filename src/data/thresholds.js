export const BUILDING_TYPES = {
  residential: {
    id: 'residential',
    label: 'Residential',
    reference: 1500,
  },
  nonResidential: {
    id: 'nonResidential',
    label: 'Non-Residential',
    reference: 1000,
  },
  industrial: {
    id: 'industrial',
    label: 'Industrial',
    reference: 2500,
  },
}

export const TIERS = [
  { id: 'platinum', label: 'Platinum', reduction: 30, ratio: 0.7 },
  { id: 'goldPlus', label: 'Gold Plus', reduction: 25, ratio: 0.75 },
  { id: 'gold', label: 'Gold', reduction: 20, ratio: 0.8 },
  { id: 'certified', label: 'Certified', reduction: 10, ratio: 0.9 },
]

export const BENCHMARK_NOTE =
  'BCA Green Mark 2021 Whole Life Carbon. A1–4 superstructure reference values.'
