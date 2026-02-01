import { configureStore } from '@reduxjs/toolkit';
import coinsReducer from './slices/coinsSlice';
import selectedCoinsReducer from './slices/selectedCoinsSlice';

export const store = configureStore({
  reducer: {
    coins: coinsReducer,
    selectedCoins: selectedCoinsReducer,
  },
});

// Subscribe to store changes and save selected coins to localStorage
store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem('selectedCoinIds', JSON.stringify(state.selectedCoins.selectedCoinIds));
  } catch (error) {
    console.error('Error saving selected coins to localStorage:', error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

