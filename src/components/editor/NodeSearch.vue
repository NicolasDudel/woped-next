<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePetriNetStore } from '@/stores/petriNet'
import { searchNodes } from '@/utils/nodeSearch'

const emit = defineEmits(['activate'])
const store = usePetriNetStore()
const isOpen = ref(false)
const query = ref('')
const activeId = ref(null)
const rootRef = ref(null)
const panelRef = ref(null)
const inputRef = ref(null)
const resultsRef = ref(null)
let previousFocus = null

const results = computed(() => searchNodes(store.net, query.value))
const activeIndex = computed(() => results.value.findIndex((result) => result.id === activeId.value))

function activate(index) {
  const result = results.value[index]
  if (!isOpen.value || !result) return
  activeId.value = result.id
  emit('activate', result.id)
}

function navigate(direction) {
  const count = results.value.length
  if (!count) return
  const index = activeIndex.value < 0 ? 0 : (activeIndex.value + direction + count) % count
  activate(index)
}

// A new query or net starts at its first result. On other net edits, retain the
// active result where possible and otherwise activate the first remaining one.
watch([query, () => store.activeNetId], () => {
  activeId.value = null
  activate(0)
})
watch(results, (matches) => {
  if (!matches.length) {
    activeId.value = null
  } else if (activeIndex.value < 0) {
    activate(0)
  }
})
watch([activeId, activeIndex, query], async ([id, index]) => {
  if (!id || index < 0) return
  await nextTick()
  if (id !== activeId.value || index !== activeIndex.value) return
  const list = resultsRef.value
  const button = list?.querySelector('[aria-pressed="true"]')
  if (!list || !button) return
  const bounds = list.getBoundingClientRect()
  const item = button.getBoundingClientRect()
  if (item.top < bounds.top) list.scrollTop += item.top - bounds.top
  else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom
})

async function openSearch() {
  if (!isOpen.value) previousFocus = document.activeElement
  isOpen.value = true
  await nextTick()
  inputRef.value?.focus()
}

function closeSearch() {
  const focusWasInSearch = panelRef.value?.contains(document.activeElement)
  isOpen.value = false
  query.value = ''
  activeId.value = null
  if (focusWasInSearch && previousFocus instanceof HTMLElement && previousFocus.isConnected) {
    previousFocus.focus()
  }
  previousFocus = null
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault()
    event.stopPropagation()
    closeSearch()
    return
  }

  if (event.key.toLowerCase() !== 'f' || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
  const target = event.target
  if (target instanceof HTMLElement && !panelRef.value?.contains(target)) {
    if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') || target.isContentEditable) return
    // The unfocusable canvas may leave focus on the document body.
    const editorRoot = rootRef.value?.closest('.petri-net-editor')
    if (target !== document.body && target !== document.documentElement && !editorRoot?.contains(target)) return
  }
  event.preventDefault()
  event.stopPropagation()
  openSearch()
}

function handleInputKeydown(event) {
  if (event.key !== 'Enter' || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return
  event.preventDefault()
  navigate(event.shiftKey ? -1 : 1)
}

onMounted(() => window.addEventListener('keydown', handleKeydown, true))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown, true))

defineExpose({ openSearch })
</script>

<template>
  <div ref="rootRef" class="node-search-container">
    <section v-if="isOpen" ref="panelRef" class="node-search" :aria-label="$t('nodeSearch.title')" @keydown.stop>
      <div class="search-controls">
        <label for="node-search-input">{{ $t('nodeSearch.title') }}</label>
        <input
          id="node-search-input"
          ref="inputRef"
          v-model="query"
          type="search"
          :placeholder="$t('nodeSearch.placeholder')"
          @keydown="handleInputKeydown"
        >
        <span class="search-status" role="status" aria-live="polite">
          {{ $t('nodeSearch.position', { current: activeIndex + 1, total: results.length }) }}
          <template v-if="query.trim() && !results.length"> — {{ $t('nodeSearch.noResults') }}</template>
        </span>
        <button type="button" :disabled="!results.length" :title="$t('nodeSearch.previous')" :aria-label="$t('nodeSearch.previous')" @click="navigate(-1)">↑</button>
        <button type="button" :disabled="!results.length" :title="$t('nodeSearch.next')" :aria-label="$t('nodeSearch.next')" @click="navigate(1)">↓</button>
        <button type="button" :title="$t('nodeSearch.close')" :aria-label="$t('nodeSearch.close')" @click="closeSearch">✕</button>
      </div>
      <ul v-if="results.length" ref="resultsRef" class="search-results">
        <li v-for="(result, index) in results" :key="result.id">
          <button type="button" class="result-btn" :class="{ active: index === activeIndex }" :aria-pressed="index === activeIndex" @click="activate(index)">
            <span>{{ index + 1 }}. {{ result.name || result.id }}</span>
            <span class="result-detail">{{ $t(`nodeSearch.${result.type}`) }} · {{ result.id }}</span>
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.node-search-container {
  flex: 0 0 auto;
  min-width: 0;
}

.node-search {
  flex: 0 0 auto;
  min-width: 0;
  padding: 8px 12px;
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 13px;
}

.search-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.search-controls input {
  flex: 1 1 160px;
  min-width: 0;
  padding: 5px 8px;
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.search-controls button,
.result-btn {
  padding: 5px 8px;
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  cursor: pointer;
}

.search-controls button:disabled {
  opacity: 0.5;
  cursor: default;
}

.search-status {
  color: var(--color-text-secondary);
}

.search-results {
  max-height: min(120px, max(40px, calc(100vh - 480px)));
  overflow-y: auto;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.result-btn {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.result-btn > span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.result-btn:hover,
.result-btn.active {
  background: var(--color-bg-tertiary);
  border-color: var(--color-primary);
}

.result-btn.active {
  font-weight: 700;
  border-width: 2px;
}

.result-detail {
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}
</style>
