import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'smartcart:compare'

const readStoredComparison = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored.slice(0, 3) : []
  } catch {
    return []
  }
}

const initialState = {
  items: readStoredComparison(),
  message: '',
  isOpen: false
}

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    hydrateCompare: (state, action) => {
      state.items = Array.isArray(action.payload) ? action.payload.slice(0, 3) : []
      state.message = ''
    },
    addToCompare: (state, action) => {
      const product = action.payload
      if (state.items.some(item => item.id === product.id)) {
        state.message = 'This product is already in your comparison.'
        return
      }
      if (state.items.length >= 3) {
        state.message = 'You can compare up to three products at a time.'
        return
      }
      state.items.push(product)
      state.message = `${product.name} added to comparison.`
    },
    removeFromCompare: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      state.message = ''
    },
    clearCompare: (state) => {
      state.items = []
      state.message = ''
    },
    openCompare: (state) => { state.isOpen = true },
    closeCompare: (state) => { state.isOpen = false },
    clearCompareMessage: (state) => { state.message = '' }
  }
})

export const {
  hydrateCompare,
  addToCompare,
  removeFromCompare,
  clearCompare,
  openCompare,
  closeCompare,
  clearCompareMessage
} = compareSlice.actions

export default compareSlice.reducer
