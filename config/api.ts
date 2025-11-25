// TMDB API Configuration
// ========================================================================
// 📝 STEP 1: Get your FREE API key from: https://www.themoviedb.org/settings/api
//    - Sign up for free account
//    - Go to Settings → API → Request an API Key
//    - Choose "Developer" option
//    - Copy your API key
//
// 📝 STEP 2: Replace "YOUR_TMDB_API_KEY_HERE" below with your actual key
//    Example: export const TMDB_API_KEY = "abc123def456ghi789...";
//
// 📝 STEP 3: Save this file and restart your Expo server
// ========================================================================

// Try to get API key from environment variable, fallback to default
// ⬇️ REPLACE "YOUR_TMDB_API_KEY_HERE" BELOW WITH YOUR ACTUAL API KEY ⬇️
// 
// EASIEST WAY: Just replace the "YOUR_TMDB_API_KEY_HERE" part with your key
// Example: export const TMDB_API_KEY = "abc123def456ghi789jkl012mno345pqr678";
//
export const TMDB_API_KEY =
  process.env.EXPO_PUBLIC_TMDB_API_KEY || "ec796fdab3e4cb61a2c324ce9e117f6f";
export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Image base URL for TMDB
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// DummyJSON API (no key required)
export const DUMMYJSON_BASE_URL = "https://dummyjson.com";

