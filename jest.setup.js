// Polyfill for FormData (needed for Expo) - must be first
global.FormData = class FormData {
  constructor() {
    this.data = {};
  }
  append(key, value) {
    this.data[key] = value;
  }
  get(key) {
    return this.data[key];
  }
};

import 'react-native-gesture-handler/jestSetup';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock expo modules
jest.mock('expo-constants', () => ({
  appOwnership: 'expo',
  expoVersion: '1.0.0',
}));

// Mock expo vector icons
jest.mock('@expo/vector-icons', () => ({
  Entypo: 'Entypo',
  MaterialIcons: 'MaterialIcons',
}));

