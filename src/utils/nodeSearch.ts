import type { PetriNet } from '@/types/petri-net'
import { isOperator, isSubProcess } from '@/types/petri-net'

export interface NodeSearchResult {
  id: string
  name: string
  type: 'place' | 'transition'
}

/** Search only the ordinary nodes of the supplied net, in their existing order. */
export function searchNodes(net: PetriNet, query: string): NodeSearchResult[] {
  const term = query.trim().toLowerCase()
  if (!term) return []

  const matches = (node: { name: string; id: string }) =>
    node.name.toLowerCase().includes(term) || node.id.toLowerCase().includes(term)

  return [
    ...net.places.filter(matches).map(({ id, name }) => ({ id, name, type: 'place' as const })),
    ...net.transitions
      .filter((node) => !isOperator(node) && !isSubProcess(node) && matches(node))
      .map(({ id, name }) => ({ id, name, type: 'transition' as const })),
  ]
}
