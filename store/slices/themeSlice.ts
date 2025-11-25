import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: 'light',
};

// Load theme from storage
export const loadTheme = async (): Promise<ThemeMode> => {
  try {
    const theme = await AsyncStorage.getItem('theme');
    return (theme as ThemeMode) || 'light';
  } catch (error) {
    console.error('Error loading theme:', error);
    return 'light';
  }
};

// Save theme to storage
const saveThemeToStorage = async (mode: ThemeMode) => {
  try {
    await AsyncStorage.setItem('theme', mode);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      saveThemeToStorage(action.payload);
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      saveThemeToStorage(state.mode);
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

