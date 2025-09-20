import { apiClient } from './api';
import sampleData from '../json/sample.json';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export class ProductsService {
  async fetchProducts(): Promise<Product[]> {
    try {
      // Try to fetch from API first
      const products = await apiClient.get<Product[]>('');
      return products;
    } catch (error) {
      console.warn('API fetch failed, using local data:', error);
      // Fallback to local JSON file
      return sampleData as Product[];
    }
  }
}

export const productsService = new ProductsService();
