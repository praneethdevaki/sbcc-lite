const MASS_FACTORS_TO_KG = {
  kg: 1,
  tonnes: 1000,
}

const CATEGORY_ASSUMPTIONS = {
  Concrete: {
    tonnesPerM3: 2.4,
    m2ThicknessM: 0.2,
  },
  Steel: {
    tonnesPerM3: 7.85,
    tonnesPerM2: 0.05,
  },
  Glass: {
    kgPerM2: 15,
    kgPerM3: 2500,
  },
  Timber: {
    tonnesPerM3: 0.5,
    tonnesPerM2: 0.03,
  },
  Other: {
    tonnesPerM3: 1,
    tonnesPerM2: 0.02,
  },
}

function kgPerUnit(unit, category) {
  if (MASS_FACTORS_TO_KG[unit]) return MASS_FACTORS_TO_KG[unit]

  const assumptions = CATEGORY_ASSUMPTIONS[category] ?? CATEGORY_ASSUMPTIONS.Other
  if (unit === 'm3') return (assumptions.tonnesPerM3 ?? 1) * 1000
  if (unit === 'm2') {
    if (assumptions.kgPerM2) return assumptions.kgPerM2
    if (assumptions.tonnesPerM2) return assumptions.tonnesPerM2 * 1000
    if (assumptions.tonnesPerM3 && assumptions.m2ThicknessM) {
      return assumptions.tonnesPerM3 * assumptions.m2ThicknessM * 1000
    }
  }

  return null
}

export function convertEmissionFactor(ef, fromUnit, toUnit, category) {
  if (fromUnit === toUnit) return Number(ef) || 0
  if (toUnit === 'pieces' || fromUnit === 'pieces') return Number(ef) || 0

  const fromKg = kgPerUnit(fromUnit, category)
  const toKg = kgPerUnit(toUnit, category)
  if (!fromKg || !toKg) return Number(ef) || 0

  return Number(((Number(ef) || 0) / fromKg * toKg).toFixed(1))
}
