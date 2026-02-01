import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SelectedCoinsState {
  selectedCoinIds: string[];
}

// Load selected coins from localStorage on initialization
const loadSelectedCoinsFromStorage = (): string[] => {
  try {
    const stored = localStorage.getItem('selectedCoinIds');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading selected coins from localStorage:', error);
  }
  return [];
};

const initialState: SelectedCoinsState = {
  selectedCoinIds: loadSelectedCoinsFromStorage(),
};

const selectedCoinsSlice = createSlice({
  name: 'selectedCoins',
  initialState,
  reducers: {
    toggleCoin: (state, action: PayloadAction<string>) => {
      const coinId = action.payload;
      const index = state.selectedCoinIds.indexOf(coinId);
      if (index === -1) {
        state.selectedCoinIds.push(coinId);
      } else {
        state.selectedCoinIds.splice(index, 1);
      }
    },
    clearSelectedCoins: (state) => {
      state.selectedCoinIds = [];
    },
  },
});

export const { toggleCoin, clearSelectedCoins } = selectedCoinsSlice.actions;
export default selectedCoinsSlice.reducer;

