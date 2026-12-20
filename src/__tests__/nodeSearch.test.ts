import { describe, expect, it } from 'vitest'
import { searchNodes } from '@/utils/nodeSearch'
import { OperatorType, type PetriNet } from '@/types/petri-net'

const net: PetriNet = {
  id: 'main',
  name: 'Main',
  places: [
    { id: 'invoice-place', name: 'Invoice Review', position: { x: 0, y: 0 }, tokens: 2, capacity: -1 },
    { id: 'p2', name: 'invoice archive', position: { x: 0, y: 0 }, tokens: 0, capacity: -1 },
    { id: 'p3', name: 'Other', position: { x: 0, y: 0 }, tokens: 0, capacity: -1 },
  ],
  transitions: [
    { id: 'T42', name: 'invoice transition', position: { x: 0, y: 0 } },
    { id: 't2', name: 'Invoice next', position: { x: 0, y: 0 } },
    { id: 'bad-op', name: 'Invoice operator', position: { x: 0, y: 0 }, operatorType: OperatorType.AND_SPLIT } as PetriNet['operators'][number],
    { id: 'bad-sub', name: 'Invoice subprocess', position: { x: 0, y: 0 }, subNetId: 'other', collapsed: true } as PetriNet['subProcesses'][number],
  ],
  operators: [{ id: 'op', name: 'Invoice operator', position: { x: 0, y: 0 }, operatorType: OperatorType.AND_SPLIT }],
  subProcesses: [{ id: 'sub', name: 'Invoice subprocess', position: { x: 0, y: 0 }, subNetId: 'other', collapsed: true }],
  arcs: [{ id: 'invoice-arc', sourceId: 'p2', targetId: 'T42', weight: 1, waypoints: [] }],
}

describe('node search matching', () => {
  it('matches trimmed names and IDs case-insensitively, once per node and in net order', () => {
    expect(searchNodes(net, ' InVoIcE ').map(({ id, type }) => [id, type])).toEqual([
      ['invoice-place', 'place'],
      ['p2', 'place'],
      ['T42', 'transition'],
      ['t2', 'transition'],
    ])
    expect(searchNodes(net, ' t42 ').map(({ id }) => id)).toEqual(['T42'])
  })

  it('ignores empty queries, unmatched queries and all other element types', () => {
    expect(searchNodes(net, '')).toEqual([])
    expect(searchNodes(net, '  \t ')).toEqual([])
    expect(searchNodes(net, 'missing')).toEqual([])
    expect(searchNodes(net, 'operator')).toEqual([])
    expect(searchNodes(net, 'subprocess')).toEqual([])
    expect(searchNodes(net, 'invoice-arc')).toEqual([])
  })

  it('handles hundreds of nodes without changing their order', () => {
    const largeNet: PetriNet = {
      ...net,
      places: Array.from({ length: 300 }, (_, index) => ({
        id: `p${index}`, name: `Invoice ${index}`, position: { x: index, y: 0 }, tokens: 0, capacity: -1,
      })),
      transitions: Array.from({ length: 300 }, (_, index) => ({
        id: `t${index}`, name: `Invoice ${index}`, position: { x: index, y: 10 },
      })),
    }
    const results = searchNodes(largeNet, 'invoice')
    expect(results).toHaveLength(600)
    expect(results.map(({ id }) => id)).toEqual([
      ...largeNet.places.map(({ id }) => id),
      ...largeNet.transitions.map(({ id }) => id),
    ])
  })
})
