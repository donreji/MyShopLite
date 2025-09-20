import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, productsService } from '../services/productsService';
import { getItem, setItem } from '../utils/asyncStorage';

interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  favoriteIds: string[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

const initialState: ProductsState = {
  products: [],
  filteredProducts: [],
  favoriteIds: [],
  loading: false,
  error: null,
  searchQuery: '',
};

// Async thunk for fetching products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const products = await productsService.fetchProducts();
    return products;
  }
);

// Async thunk for loading favorites from storage
export const loadFavorites = createAsyncThunk(
  'products/loadFavorites',
  async () => {
    const favorites = await getItem<string[]>('favorites');
    return favorites || [];
  }
);

// Async thunk for saving favorites to storage
export const saveFavorites = createAsyncThunk(
  'products/saveFavorites',
  async (favoriteIds: string[]) => {
    const success = await setItem('favorites', favoriteIds);
    if (!success) {
      throw new Error('Failed to save favorites');
    }
    return favoriteIds;
  }
);

// Thunk for toggling favorites with automatic persistence
export const toggleFavoriteAsync = (productId: string) => async (dispatch: any, getState: any) => {
  dispatch(dispatchToggleFavoriteLocal(productId));
  const { favoriteIds } = getState().products;
  try {
    await dispatch(saveFavorites(favoriteIds)).unwrap();
  } catch (error) {
    console.error('Failed to save favorites after toggle:', error);
    // Optionally revert the change if save failed
    dispatch(dispatchToggleFavoriteLocal(productId));
  }
};

// Local action for toggling favorites (used internally)
const dispatchToggleFavoriteLocal = (productId: string) => ({
  type: 'products/toggleFavoriteLocal',
  payload: productId,
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      // Filter products based on search query
      if (action.payload.trim() === '') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(product =>
          product.name.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
    },
    clearSearch: (state) => {
      state.searchQuery = '';
      state.filteredProducts = state.products;
    },
    clearFavorites: (state) => {
      state.favoriteIds = [];
    },
    toggleFavoriteLocal: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      const index = state.favoriteIds.indexOf(productId);
      if (index > -1) {
        // Remove from favorites
        state.favoriteIds.splice(index, 1);
      } else {
        // Add to favorites
        state.favoriteIds.push(productId);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        state.filteredProducts = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favoriteIds = action.payload;
      })
      .addCase(saveFavorites.fulfilled, (state, action) => {
        state.favoriteIds = action.payload;
      });
  },
});

export const { setSearchQuery, clearSearch, clearFavorites, toggleFavoriteLocal } = productsSlice.actions;
export default productsSlice.reducer;
