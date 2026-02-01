import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CoinModel } from '../../Models/CoinModel';

export type Coin = CoinModel;

interface CoinsState {
  coins: Coin[];
  filteredCoins: Coin[];
  loading: boolean;
  error: string | null;
}

const initialState: CoinsState = {
  coins: [],
  filteredCoins: [],
  loading: false,
  error: null,
};

const coinsSlice = createSlice({
  name: 'coins',
  initialState,
  reducers: {
    setCoins: (state, action: PayloadAction<Coin[]>) => {
      state.coins = action.payload;
      state.filteredCoins = action.payload;
    },
    filterCoins: (state, action: PayloadAction<string>) => {
      const searchTerm = action.payload.toLowerCase();
      if (searchTerm === '') {
        state.filteredCoins = state.coins;
      } else {
        state.filteredCoins = state.coins.filter(
          (coin) =>
            coin.name.toLowerCase().includes(searchTerm) ||
            coin.symbol.toLowerCase().includes(searchTerm)
        );
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setCoins, filterCoins, setLoading, setError } = coinsSlice.actions;
export default coinsSlice.reducer;

