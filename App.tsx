import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { loadFavorites } from './src/store/productsSlice';
import AppNavigator from './src/navigation/AppNavigator';

function AppContent() {
  useEffect(() => {
    store.dispatch(loadFavorites());
  }, []);

  return (
    <>
      <AppNavigator />
      <StatusBar style="auto" />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
