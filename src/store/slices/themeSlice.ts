import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ✅ Define the shape of your slice's state
export interface ThemeState {
  mode: 'light' | 'dark';
}

// ✅ Initial state with type
const initialState: ThemeState = {
  mode: 'light',
};

// ✅ Create the slice with typed reducers
const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.mode = action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
