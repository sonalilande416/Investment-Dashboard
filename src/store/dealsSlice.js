import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchDealById, fetchDeals } from '../services/dealService'

const initialFilters = {
  search: '',
  industry: 'All',
  risk: 'All',
  roi: 0,
  investment: 500000,
  sort: 'roi',
  page: 1,
  pageSize: 10,
}

export const loadDeals = createAsyncThunk('deals/load', async (filters) => fetchDeals(filters))
export const loadDealDetails = createAsyncThunk('deals/details', async (id) => fetchDealById(id))

const dealsSlice = createSlice({
  name: 'deals',
  initialState: {
    filters: initialFilters,
    items: [],
    total: 0,
    status: 'idle',
    error: null,
    selected: null,
    selectedStatus: 'idle',
  },
  reducers: {
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload, page: action.payload.page ?? 1 }
    },
    resetFilters(state) {
      state.filters = initialFilters
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadDeals.pending, (state) => {
        state.status = state.items.length ? 'refreshing' : 'loading'
        state.error = null
      })
      .addCase(loadDeals.fulfilled, (state, action) => {
        state.items = action.payload.items
        state.total = action.payload.total
        state.status = 'succeeded'
      })
      .addCase(loadDeals.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(loadDealDetails.pending, (state) => {
        state.selectedStatus = 'loading'
      })
      .addCase(loadDealDetails.fulfilled, (state, action) => {
        state.selected = action.payload
        state.selectedStatus = 'succeeded'
      })
      .addCase(loadDealDetails.rejected, (state, action) => {
        state.selectedStatus = 'failed'
        state.error = action.error.message
      })
  },
})

export const { setFilter, resetFilters } = dealsSlice.actions
export default dealsSlice.reducer
