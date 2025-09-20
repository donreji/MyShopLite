import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Get an item from AsyncStorage by key
 * @param key - The key to retrieve
 * @returns Promise resolving to the parsed value or null if not found
 */
export async function getItem<T = any>(key: string): Promise<T | null> {
  try {
    const item = await AsyncStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error getting item with key "${key}":`, error);
    return null;
  }
}

/**
 * Set an item in AsyncStorage with a key
 * @param key - The key to store the value under
 * @param value - The value to store (will be JSON stringified)
 * @returns Promise resolving to true if successful, false if failed
 */
export async function setItem<T = any>(key: string, value: T): Promise<boolean> {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error(`Error setting item with key "${key}":`, error);
    return false;
  }
}

/**
 * Remove an item from AsyncStorage by key
 * @param key - The key to remove
 * @returns Promise resolving to true if successful, false if failed
 */
export async function removeItem(key: string): Promise<boolean> {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing item with key "${key}":`, error);
    return false;
  }
}

/**
 * Clear all items from AsyncStorage
 * @returns Promise resolving to true if successful, false if failed
 */
export async function clearAll(): Promise<boolean> {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing AsyncStorage:', error);
    return false;
  }
}

/**
 * Get all keys from AsyncStorage
 * @returns Promise resolving to array of keys or null if failed
 */
export async function getAllKeys(): Promise<readonly string[] | null> {
  try {
    return await AsyncStorage.getAllKeys();
  } catch (error) {
    console.error('Error getting all keys:', error);
    return null;
  }
}
