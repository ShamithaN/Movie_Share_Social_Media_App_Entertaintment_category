import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  original_title?: string;
  original_language?: string;
  genre_ids?: number[];
}

interface FavoritesState {
  favorites: Movie[];
  isLoading: boolean;
}

const initialState: FavoritesState = {
  favorites: [],
  isLoading: false,
};

// Load favorites from storage
export const loadFavorites = createAsyncThunk('favorites/loadFavorites', async () => {
  try {
    const favoritesStr = await AsyncStorage.getItem('favorites');
    if (favoritesStr) {
      return JSON.parse(favoritesStr);
    }
    return [];
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
});

// Save favorites to storage
const saveFavoritesToStorage = async (favorites: Movie[]) => {
  try {
    await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Movie>) => {
      const exists = state.favorites.find((fav) => fav.id === action.payload.id);
      if (!exists) {
        state.favorites.push(action.payload);
        saveFavoritesToStorage(state.favorites);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter((fav) => fav.id !== action.payload);
      saveFavoritesToStorage(state.favorites);
    },
    toggleFavorite: (state, action: PayloadAction<Movie>) => {
      const exists = state.favorites.find((fav) => fav.id === action.payload.id);
      if (exists) {
        state.favorites = state.favorites.filter((fav) => fav.id !== action.payload.id);
      } else {
        state.favorites.push(action.payload);
      }
      saveFavoritesToStorage(state.favorites);
    },
    clearFavorites: (state) => {
      state.favorites = [];
      saveFavoritesToStorage([]);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.favorites = action.payload;
      })
      .addCase(loadFavorites.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

