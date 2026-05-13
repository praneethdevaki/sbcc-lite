import Fuse from 'fuse.js'
import { MATERIALS_DB } from '../data/materials'

const fuse = new Fuse(MATERIALS_DB, {
  keys: ['name', 'aliases'],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
})

export function searchMaterials(query) {
  if (!query || query.trim().length < 2) return []
  return fuse.search(query.trim()).slice(0, 5).map((result) => result.item)
}
