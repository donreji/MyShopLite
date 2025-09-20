import { configureStore } from '@reduxjs/toolkit';
import productsReducer, {
  toggleFavoriteAsync,
  clearFavorites,
  loadFavorites,
  saveFavorites
} from '../src/store/productsSlice';
import { setItem, getItem } from '../src/utils/asyncStorage';

// Mock AsyncStorage utilities
jest.mock('../src/utils/asyncStorage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
}));

describe('Favorites Functionality', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        products: productsReducer,
      },
    });
    jest.clearAllMocks();
  });

  describe('Adding to Favorites', () => {
    it('should increase favorites count when adding a favorite', async () => {
      // Arrange
      const initialState = store.getState().products;
      const initialFavoritesCount = initialState.favoriteIds.length;
      const productId = 'test-product-1';

      setItem.mockResolvedValue(true);

      // Act
      await store.dispatch(toggleFavoriteAsync(productId));
      const newState = store.getState().products;

      // Assert
      expect(newState.favoriteIds).toContain(productId);
      expect(newState.favoriteIds.length).toBe(initialFavoritesCount + 1);
      expect(setItem).toHaveBeenCalledWith('favorites', [productId]);
    });

    it('should not add duplicate favorites', async () => {
      // Arrange
      const productId = 'test-product-1';
      setItem.mockResolvedValue(true);

      // Act - Add same product twice
      await store.dispatch(toggleFavoriteAsync(productId));
      await store.dispatch(toggleFavoriteAsync(productId));
      const newState = store.getState().products;

      // Assert
      expect(newState.favoriteIds).toHaveLength(0); // Should be removed on second toggle
      expect(setItem).toHaveBeenCalledTimes(2);
    });
  });

  describe('Removing from Favorites', () => {
    it('should decrease favorites count when removing a favorite', async () => {
      // Arrange
      const productId = 'test-product-1';
      setItem.mockResolvedValue(true);

      // First add the favorite
      await store.dispatch(toggleFavoriteAsync(productId));
      const afterAddState = store.getState().products;
      expect(afterAddState.favoriteIds).toContain(productId);
      expect(afterAddState.favoriteIds).toHaveLength(1);

      // Act - Remove the favorite
      await store.dispatch(toggleFavoriteAsync(productId));
      const afterRemoveState = store.getState().products;

      // Assert
      expect(afterRemoveState.favoriteIds).not.toContain(productId);
      expect(afterRemoveState.favoriteIds).toHaveLength(0);
      expect(setItem).toHaveBeenCalledTimes(2);
    });

    it('should handle removing non-existent favorite gracefully', async () => {
      // Arrange
      const productId = 'non-existent-product';
      setItem.mockResolvedValue(true);

      // Act
      await store.dispatch(toggleFavoriteAsync(productId));
      const newState = store.getState().products;

      // Assert
      expect(newState.favoriteIds).toContain(productId);
      expect(newState.favoriteIds).toHaveLength(1);
    });
  });

  describe('Clear All Favorites', () => {
    it('should clear all favorites and reset count to zero', () => {
      // Arrange
      const initialState = {
        ...store.getState().products,
        favoriteIds: ['product-1', 'product-2', 'product-3']
      };

      store = configureStore({
        reducer: {
          products: productsReducer,
        },
        preloadedState: {
          products: initialState
        }
      });

      expect(store.getState().products.favoriteIds).toHaveLength(3);

      // Act
      store.dispatch(clearFavorites());
      const newState = store.getState().products;

      // Assert
      expect(newState.favoriteIds).toHaveLength(0);
      expect(newState.favoriteIds).toEqual([]);
    });
  });

  describe('Persistence', () => {
    it('should load favorites from storage on app start', async () => {
      // Arrange
      const storedFavorites = ['product-1', 'product-2'];
      getItem.mockResolvedValue(storedFavorites);

      // Act
      await store.dispatch(loadFavorites());
      const newState = store.getState().products;

      // Assert
      expect(getItem).toHaveBeenCalledWith('favorites');
      expect(newState.favoriteIds).toEqual(storedFavorites);
      expect(newState.favoriteIds).toHaveLength(2);
    });

    it('should save favorites to storage when toggling', async () => {
      // Arrange
      const productId = 'test-product';
      setItem.mockResolvedValue(true);

      // Act
      await store.dispatch(toggleFavoriteAsync(productId));

      // Assert
      expect(setItem).toHaveBeenCalledWith('favorites', [productId]);
    });
  });
});
