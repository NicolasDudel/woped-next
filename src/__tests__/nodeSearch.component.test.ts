import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { defineComponent, h, nextTick } from 'vue'
import PetriNetEditor from '@/components/editor/PetriNetEditor.vue'
import OverviewPanel from '@/components/editor/OverviewPanel.vue'
import { i18n, setLocale } from '@/i18n'
import { usePetriNetStore } from '@/stores/petriNet'
import { useHelpStore } from '@/stores/help'
import { useTokenGameStore } from '@/stores/tokenGame'
import { OperatorType } from '@/types/petri-net'

const StageStub = defineComponent({
  props: ['config'],
  setup(_props, { slots, expose }) {
    expose({ getStage: () => null })
    return () => h('div', slots.default?.())
  },
})
const LayerStub = defineComponent({
  props: ['config'],
  setup(_props, { slots }) {
    return () => h('div', slots.default?.())
  },
})

let wrapper: VueWrapper | undefined

function mountEditor() {
  wrapper = mount(PetriNetEditor, {
    attachTo: document.body,
    global: {
      plugins: [i18n],
      stubs: {
        'v-stage': StageStub,
        'v-layer': LayerStub,
        EditorGrid: true,
        PlaceNode: true,
        TransitionNode: true,
        OperatorNode: true,
        SubProcessNode: true,
        ArcEdge: true,
        TokenAnimation: true,
        QuickConnectPad: true,
        FileMenu: true,
        SettingsDialog: true,
        OperatorAalstIcon: true,
        ViewToolbar: true,
        OverviewPanel: true,
        PropertiesPanel: true,
        TokenGameControls: true,
        AnalysisPanel: true,
        SimulationPanel: true,
        ChatPanel: true,
        HelpDialog: true,
        GuidedTour: true,
      },
    },
  })
  return wrapper
}

function key(target: Element, keyName: string, modifiers: KeyboardEventInit = {}) {
  const event = new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true, ...modifiers })
  target.dispatchEvent(event)
  return event
}

async function settle() {
  await nextTick()
  await nextTick()
  await nextTick()
}

async function openByButton(editor: VueWrapper) {
  await editor.get('button[aria-label="Find nodes"]').trigger('click')
  await settle()
}

describe('node search in the editor', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setActivePinia(createPinia())
    setLocale('en')
    localStorage.clear()
    usePetriNetStore().hydratedFromStorage = true
    useHelpStore().hasSeenWelcome = true
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800)
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(600)
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 600, width: 800, height: 600,
      toJSON: () => ({}),
    })
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
    vi.clearAllTimers()
    vi.useRealTimers()
    vi.restoreAllMocks()
    setLocale('en')
    document.body.innerHTML = ''
  })

  it('opens by Ctrl+F or Cmd+F and button, focuses, closes and cleans up its listener', async () => {
    const store = usePetriNetStore()
    const place = store.addPlace({ x: 10, y: 20 }, 'Invoice')
    const editor = mountEditor()
    const canvas = editor.get('.editor-canvas').element
    const ctrlF = key(canvas, 'f', { ctrlKey: true })
    expect(ctrlF.defaultPrevented).toBe(true)
    await settle()
    expect(document.activeElement).toBe(editor.get('#node-search-input').element)
    await editor.get('#node-search-input').setValue('invoice')
    await settle()
    expect(store.selectedIds).toEqual([place.id])

    const escape = key(editor.get('.result-btn').element, 'Escape')
    expect(escape.defaultPrevented).toBe(true)
    await settle()
    expect(editor.find('#node-search-input').exists()).toBe(false)
    expect(store.selectedIds).toEqual([place.id])

    expect(key(canvas, 'f', { metaKey: true }).defaultPrevented).toBe(true)
    await settle()
    expect(document.activeElement).toBe(editor.get('#node-search-input').element)
    await editor.get('button[aria-label="Close node search"]').trigger('click')
    expect(editor.find('#node-search-input').exists()).toBe(false)
    await openByButton(editor)
    expect(document.activeElement).toBe(editor.get('#node-search-input').element)

    editor.unmount()
    wrapper = undefined
    expect(key(document.body, 'f', { ctrlKey: true }).defaultPrevented).toBe(false)
  })

  it('keeps floating canvas controls inside the canvas stage when search and results resize it', async () => {
    const store = usePetriNetStore()
    store.addPlace({ x: 10, y: 20 }, 'Invoice')
    const editor = mountEditor()
    const container = editor.get('.canvas-container').element
    const stage = editor.get('.canvas-stage').element
    const search = editor.get('.node-search-container').element
    const canvas = editor.get('.editor-canvas').element
    const toolbar = editor.get('.view-toolbar-container').element
    const overview = editor.get('.overview-container').element

    expect(search.parentElement).toBe(container)
    expect(stage.parentElement).toBe(container)
    expect(canvas.parentElement).toBe(stage)
    expect(toolbar.parentElement).toBe(stage)
    expect(overview.parentElement).toBe(stage)

    await openByButton(editor)
    await editor.get('#node-search-input').setValue('invoice')
    await settle()
    expect(search.contains(editor.get('.search-results').element)).toBe(true)
    expect(stage.contains(toolbar)).toBe(true)
    await editor.get('button[aria-label="Close node search"]').trigger('click')
    expect(editor.find('.search-results').exists()).toBe(false)
    expect(stage.contains(canvas)).toBe(true)
    expect(stage.contains(toolbar)).toBe(true)
  })

  it('collapses the side panel on narrow windows, allows reopening and removes the resize listener', async () => {
    let onChange: ((event: { matches: boolean }) => void) | undefined
    const addEventListener = vi.fn((_name, handler) => { onChange = handler })
    const removeEventListener = vi.fn()
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true, addEventListener, removeEventListener,
    } as unknown as MediaQueryList)
    const editor = mountEditor()
    expect(editor.get('.right-panel').classes()).toContain('collapsed')
    await editor.get('.expand-toggle.primary').trigger('click')
    expect(editor.get('.right-panel').classes()).not.toContain('collapsed')
    onChange?.({ matches: true })
    await settle()
    expect(editor.get('.right-panel').classes()).toContain('collapsed')
    editor.unmount()
    wrapper = undefined
    expect(removeEventListener).toHaveBeenCalledWith('change', onChange)
  })

  it('makes the overview expandable in compact canvas space', async () => {
    wrapper = mount(OverviewPanel, { props: { compact: true }, global: { plugins: [i18n] } })
    const toggle = wrapper.get('.overview-toggle')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect((wrapper.get('canvas').element as HTMLElement).style.display).toBe('none')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect((wrapper.get('canvas').element as HTMLElement).style.display).not.toBe('none')
    await wrapper.setProps({ compact: false })
    expect(wrapper.find('.overview-toggle').exists()).toBe(false)
    expect((wrapper.get('canvas').element as HTMLElement).style.display).not.toBe('none')
    await wrapper.setProps({ compact: true })
    expect(wrapper.get('.overview-toggle').attributes('aria-expanded')).toBe('false')
  })

  it('does not intercept the shortcut in other editable controls', async () => {
    const editor = mountEditor()
    const host = editor.get('.editor-main').element
    for (const tag of ['input', 'textarea', 'select', 'div']) {
      const field = document.createElement(tag)
      if (tag === 'div') {
        field.setAttribute('contenteditable', 'true')
        field.innerHTML = '<span>kept</span>'
      } else if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.value = 'kept'
      }
      host.appendChild(field)
      const target = field.firstElementChild ?? field
      expect(key(target, 'f', { ctrlKey: true }).defaultPrevented).toBe(false)
      expect(key(target, 'f', { metaKey: true }).defaultPrevented).toBe(false)
      expect(editor.find('#node-search-input').exists()).toBe(false)
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) expect(field.value).toBe('kept')
      if (tag === 'div') expect(field.textContent).toBe('kept')
      field.remove()
    }
    const outsideButton = document.createElement('button')
    document.body.appendChild(outsideButton)
    expect(key(outsideButton, 'f', { ctrlKey: true }).defaultPrevented).toBe(false)
    outsideButton.remove()
    await openByButton(editor)
    const externalInput = document.createElement('input')
    externalInput.value = 'unchanged'
    document.body.appendChild(externalInput)
    externalInput.focus()
    expect(key(externalInput, 'f', { ctrlKey: true }).defaultPrevented).toBe(false)
    expect(document.activeElement).toBe(externalInput)
    expect(externalInput.value).toBe('unchanged')
    externalInput.remove()
    await settle()
  })

  it('navigates in order, wraps, resets for new queries and leaves selection alone with no results', async () => {
    const store = usePetriNetStore()
    const p1 = store.addPlace({ x: 100, y: 200 }, 'Invoice Review')
    const p2 = store.addPlace({ x: 200, y: 300 }, 'invoice archive')
    const t1 = store.addTransition({ x: 300, y: 400 }, 'Invoice action')
    const editor = mountEditor()
    await openByButton(editor)
    const input = editor.get('#node-search-input')
    await input.setValue(' invoice ')
    await settle()
    expect(editor.findAll('.result-btn').map((item) => item.text())).toEqual([
      expect.stringContaining('Invoice Review'),
      expect.stringContaining('invoice archive'),
      expect.stringContaining('Invoice action'),
    ])
    expect(editor.get('[role="status"]').text()).toBe('1 of 3')
    expect(store.selectedIds).toEqual([p1.id])

    key(input.element, 'Enter', { shiftKey: true })
    await settle()
    expect(store.selectedIds).toEqual([t1.id])
    expect(editor.get('[role="status"]').text()).toBe('3 of 3')
    key(input.element, 'Enter')
    await settle()
    expect(store.selectedIds).toEqual([p1.id])
    await editor.get('button[aria-label="Next result"]').trigger('click')
    expect(store.selectedIds).toEqual([p2.id])
    await editor.get('button[aria-label="Previous result"]').trigger('click')
    expect(store.selectedIds).toEqual([p1.id])
    await editor.findAll('.result-btn')[2].trigger('click')
    expect(store.selectedIds).toEqual([t1.id])
    expect(editor.findAll('.result-btn')[2].attributes('aria-pressed')).toBe('true')

    await input.setValue('INVOICE')
    await settle()
    expect(store.selectedIds).toEqual([p1.id])
    await input.setValue(t1.id.toUpperCase())
    await settle()
    expect(store.selectedIds).toEqual([t1.id])
    expect(editor.get('[role="status"]').text()).toBe('1 of 1')
    await input.setValue('not present')
    await settle()
    expect(editor.get('[role="status"]').text()).toContain('No matching nodes')
    key(input.element, 'Enter')
    await settle()
    expect(store.selectedIds).toEqual([t1.id])
    await input.setValue('  ')
    expect(editor.findAll('.result-btn')).toHaveLength(0)
    expect(editor.get('[role="status"]').text()).toBe('0 of 0')
  })

  it('updates live after edits and searches only the currently active net', async () => {
    const store = usePetriNetStore()
    const p = store.addPlace({ x: 0, y: 0 }, 'Invoice place')
    const t = store.addTransition({ x: 50, y: 50 }, 'Invoice transition')
    store.addOperator({ x: 20, y: 20 }, OperatorType.AND_SPLIT, 'Invoice operator')
    const sub = store.addSubProcess({ x: 30, y: 30 }, 'Invoice subprocess')
    const editor = mountEditor()
    await openByButton(editor)
    const input = editor.get('#node-search-input')
    await input.setValue('invoice')
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(2)
    store.updatePlace(p.id, { name: 'Renamed' })
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(1)
    expect(store.selectedIds).toEqual([t.id])
    store.deleteElement(t.id)
    await settle()
    expect(editor.get('[role="status"]').text()).toContain('No matching nodes')

    store.openSubProcess(sub.id)
    const inner = store.addPlace({ x: 900, y: 800 }, 'Invoice Review')
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(1)
    expect(store.selectedIds).toEqual([inner.id])
    store.goBack()
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(0)
    store.updatePlace(p.id, { name: 'Invoice restored' })
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(1)
    expect(store.selectedIds).toEqual([p.id])
  })

  it('renders and navigates a net containing 600 matching nodes', async () => {
    const store = usePetriNetStore()
    store.net.places = Array.from({ length: 300 }, (_, index) => ({
      id: `p${index}`, name: `Invoice ${index}`, position: { x: index, y: 0 }, tokens: 0, capacity: -1,
    }))
    store.net.transitions = Array.from({ length: 300 }, (_, index) => ({
      id: `t${index}`, name: `Invoice ${index}`, position: { x: index, y: 10 },
    }))
    const editor = mountEditor()
    await openByButton(editor)
    const input = editor.get('#node-search-input')
    await input.setValue('invoice')
    await settle()
    expect(editor.findAll('.result-btn')).toHaveLength(600)
    expect(editor.get('[role="status"]').text()).toBe('1 of 600')
    const list = editor.get('.search-results').element as HTMLElement
    const firstResult = editor.findAll('.result-btn')[0].element
    const lastResult = editor.findAll('.result-btn')[599].element
    const defaultRect = list.getBoundingClientRect()
    vi.mocked(HTMLElement.prototype.getBoundingClientRect).mockImplementation(function (this: HTMLElement) {
      if (this === list) return { ...defaultRect, top: 0, bottom: 120 }
      if (this === firstResult) return { ...defaultRect, top: -80, bottom: -60 }
      if (this === lastResult) return { ...defaultRect, top: 250, bottom: 270 }
      return defaultRect
    })
    list.scrollTop = 100
    await input.setValue('invoice ')
    await settle()
    expect(store.selectedIds).toEqual(['p0'])
    expect(list.scrollTop).toBe(20)
    list.scrollTop = 0
    const scroll = vi.spyOn(list, 'scrollTop', 'set')
    key(input.element, 'Enter', { shiftKey: true })
    await settle()
    expect(store.selectedIds).toEqual(['t299'])
    expect(editor.get('[role="status"]').text()).toBe('600 of 600')
    expect(scroll).toHaveBeenCalledWith(150)
    expect(list.scrollTop).toBe(150)
  })

  it('centers a selected off-screen node at multiple zooms and rotations without changing net or marking', async () => {
    const store = usePetriNetStore()
    const place = store.addPlace({ x: 1300, y: -700 }, 'Far invoice')
    store.updatePlace(place.id, { tokens: 3 })
    const transition = store.addTransition({ x: 10, y: 10 }, 'Other')
    store.addArc(place.id, transition.id)
    const editor = mountEditor()
    const tokenGame = useTokenGameStore()
    tokenGame.start()
    const netBefore = JSON.stringify(store.nets)
    const markingBefore = JSON.stringify(tokenGame.marking)
    const historyBefore = JSON.stringify(store.history)
    store.saveToLocalStorage()
    const persistedBefore = localStorage.getItem('woped-petrinet')
    await openByButton(editor)
    await editor.get('#node-search-input').setValue('invoice')
    await settle()

    for (const [scale, rotation] of [[0.5, 0], [2, 90], [1.25, -90], [3, 37]]) {
      store.setViewport({ x: -2500, y: 1900, scale, rotation })
      await editor.get('.result-btn').trigger('click')
      await settle()
      const config = editor.getComponent(LayerStub).props('config')
      const angle = rotation * Math.PI / 180
      const px = (place.position.x - (config.offsetX ?? 0)) * config.scaleX
      const py = (place.position.y - (config.offsetY ?? 0)) * config.scaleY
      const screenX = config.x + Math.cos(angle) * px - Math.sin(angle) * py
      const screenY = config.y + Math.sin(angle) * px + Math.cos(angle) * py
      expect(screenX).toBeCloseTo(400)
      expect(screenY).toBeCloseTo(300)
      expect(store.viewport.scale).toBe(scale)
      expect(store.viewport.rotation).toBe(rotation)
      expect(store.selectedIds).toEqual([place.id])
    }
    expect(JSON.stringify(store.nets)).toBe(netBefore)
    expect(JSON.stringify(tokenGame.marking)).toBe(markingBefore)
    expect(JSON.stringify(store.history)).toBe(historyBefore)
    store.saveToLocalStorage()
    expect(localStorage.getItem('woped-petrinet')).toBe(persistedBefore)
  })

  it('uses the resized canvas dimensions after the search results appear', async () => {
    const store = usePetriNetStore()
    const place = store.addPlace({ x: 900, y: -200 }, 'Far node')
    store.setViewport({ x: 0, y: 0, scale: 2, rotation: 90 })
    const editor = mountEditor()
    const defaultRect = editor.get('.editor-canvas').element.getBoundingClientRect()
    vi.mocked(HTMLElement.prototype.getBoundingClientRect).mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains('editor-canvas') && editor.find('.search-results').exists()) {
        return { ...defaultRect, height: 350, bottom: 350 }
      }
      return defaultRect
    })
    await openByButton(editor)
    await editor.get('#node-search-input').setValue('Far')
    await settle()
    expect(store.selectedIds).toEqual([place.id])
    expect(store.viewport.x).toBe(400 - 900 * 2)
    expect(store.viewport.y).toBe(175 - (-200) * 2)
    expect(store.viewport.scale).toBe(2)
    expect(store.viewport.rotation).toBe(90)
  })

  it('localizes accessible controls and preserves ordinary editor shortcuts', async () => {
    const store = usePetriNetStore()
    const editor = mountEditor()
    await openByButton(editor)
    const input = editor.get('#node-search-input')
    expect(editor.get('label[for="node-search-input"]').text()).toBe('Find nodes')
    key(input.element, 'p')
    expect(store.tool).toBe('select')
    setLocale('de')
    await input.setValue('kein Treffer')
    await settle()
    expect(editor.get('label[for="node-search-input"]').text()).toBe('Knoten suchen')
    expect(editor.get('[role="status"]').text()).toContain('Keine passenden Knoten')
    expect(editor.find('button[aria-label="Vorheriger Treffer"]').exists()).toBe(true)
    expect(editor.find('button[aria-label="Nächster Treffer"]').exists()).toBe(true)
    await editor.get('button[aria-label="Knotensuche schließen"]').trigger('click')
    key(editor.get('.editor-canvas').element, 'p')
    expect(store.tool).toBe('place')
  })
})
