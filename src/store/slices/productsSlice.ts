import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductsResponse, ProductsState } from '../../types';

const initialState: ProductsState = {
  products: [], categories: [], total: 0,
  loading: false, error: null,
  selectedCategory: '', currentPage: 1, limit: 12, searchQuery: '',
};

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async ({ category, skip, limit, search }: { category: string; skip: number; limit: number; search: string }, { rejectWithValue }) => {
    try {
      let url = '';
      if (search) url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
      else if (category) url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
      else url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      const res = await fetch(url);
      if (!res.ok) return rejectWithValue('Failed to fetch products');
      const data: ProductsResponse = await res.json();
      return data;
    } catch { return rejectWithValue('Network error'); }
  }
);

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('https://dummyjson.com/products/categories');
    if (!res.ok) return rejectWithValue('Failed to fetch categories');
    const data = await res.json();
    return Array.isArray(data) ? data.map((c: { name?: string } | string) => typeof c === 'string' ? c : c.name || '') : [];
  } catch { return rejectWithValue('Network error'); }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) { state.selectedCategory = action.payload; state.currentPage = 1; },
    setPage(state, action: PayloadAction<number>) { state.currentPage = action.payload; },
    setSearch(state, action: PayloadAction<string>) { state.searchQuery = action.payload; state.currentPage = 1; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<ProductsResponse>) => {
        state.loading = false; state.products = action.payload.products; state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<string[]>) => { state.categories = action.payload; });
  },
});

export const { setCategory, setPage, setSearch } = productsSlice.actions;
export default productsSlice.reducer;
