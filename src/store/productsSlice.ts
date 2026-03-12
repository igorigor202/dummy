import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts } from '../services/api';
import type { Product } from '../types';
import { DEFAULT_PAGE_SIZE } from '../constants';

export type SortField = 'title' | 'brand' | 'price' | 'rating' | 'sku';
export type SortOrder = 'asc' | 'desc';

interface ProductsState {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  search: string;
  sortBy: SortField;
  sortOrder: SortOrder;
  loading: boolean;
  error: string | null;
  selectedIds: number[];
}

const initialState: ProductsState = {
  items: [],
  total: 0,
  page: 0,
  limit: DEFAULT_PAGE_SIZE,
  search: '',
  sortBy: 'title',
  sortOrder: 'asc',
  loading: false,
  error: null,
  selectedIds: [],
};

export const loadProducts = createAsyncThunk(
  'products/load',
  async (
    params: { page?: number; limit?: number; search?: string; sortBy?: SortField; sortOrder?: SortOrder },
    { getState }
  ) => {
    const state = getState() as { products: ProductsState };
    const p = state.products;
    const page = params.page ?? p.page;
    const limit = params.limit ?? p.limit;
    const search = params.search ?? p.search;
    const sortBy = params.sortBy ?? p.sortBy;
    const sortOrder = params.sortOrder ?? p.sortOrder;
    const skip = page * limit;

    const data = await fetchProducts({
      limit,
      skip,
      search: search || undefined,
      sortBy,
      order: sortOrder,
    });
    return { ...data, page };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch: (state, action: { payload: string }) => {
      state.search = action.payload;
      state.page = 0;
    },
    setSort: (state, action: { payload: { field: SortField; order?: SortOrder } }) => {
      const { field, order } = action.payload;
      if (state.sortBy === field && !order) {
        state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = field;
        if (order) state.sortOrder = order;
      }
      state.page = 0;
    },
    setPage: (state, action: { payload: number }) => {
      state.page = action.payload;
    },
    setLimit: (state, action: { payload: number }) => {
      state.limit = action.payload;
      state.page = 0;
    },
    addLocalProduct: (state, action: { payload: Omit<Product, 'id'> }) => {
      const maxId = Math.max(0, ...state.items.map((p) => p.id), 100000);
      const newProduct: Product = {
        ...action.payload,
        id: maxId + 1,
        category: action.payload.category ?? '',
      };
      state.items = [newProduct, ...state.items];
      state.total += 1;
    },
    setSelectedIds: (state, action: { payload: number[] }) => {
      state.selectedIds = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.total = action.payload.total;
        state.page = action.payload.page;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      });
  },
});

export const { setSearch, setSort, setPage, setLimit, addLocalProduct, setSelectedIds, clearError } =
  productsSlice.actions;
export default productsSlice.reducer;
