# MeowLens - Movie Share Social Media App (Entertainment Category)

A modern React Native social media app for sharing and discovering entertainment content, built with Expo Router, Redux Toolkit, and The Movie Database (TMDB) API.

## Features

### ✅ User Authentication
- **Registration & Login**: Secure user authentication using DummyJSON API
- **Form Validation**: Yup schema validation for all input fields
- **Persistent Sessions**: Authentication state stored securely using AsyncStorage
- **User Profile**: Display logged-in user's name/username in the app header

### ✅ Navigation Structure
- **Expo Router**: File-based routing with stack and tab navigation
- **Bottom Tab Navigation**: Easy access to Home and Favorites screens
- **Stack Navigation**: Seamless navigation between screens

### ✅ Home Screen (Dynamic Movie List)
- **TMDB API Integration**: Fetches popular movies and search results
- **Movie Cards**: Each card displays:
  - Movie poster/image
  - Title
  - Description/overview
  - Rating (star rating)
  - Status badge (New, Popular, or Active)
- **Search Functionality**: Real-time movie search
- **Pull to Refresh**: Refresh movie list

### ✅ Movie Details Screen
- **Comprehensive Information**: Full movie details including:
  - Backdrop image
  - Title and overview
  - Release date
  - Rating and vote count
  - Popularity metrics
- **Navigation**: Easy navigation back to home
- **Favorite Toggle**: Add/remove from favorites directly from details

### ✅ Favorites Management
- **Persistent Storage**: Favorites saved using AsyncStorage
- **Redux State Management**: Centralized state management for favorites
- **Favorites Screen**: Dedicated screen to view all favorited movies
- **Toggle Functionality**: Add/remove favorites from any screen

### ✅ Styling and UI
- **Consistent Design**: Clean, modern UI with consistent styling
- **Feather Icons**: All icons use react-native-feather library
- **Responsive Design**: Works on various screen sizes
- **Card-based Layout**: Beautiful card components for movies

### ✅ Dark Mode (Bonus Feature)
- **Theme Toggle**: Toggle between light and dark modes
- **Persistent Theme**: Theme preference saved to AsyncStorage
- **System-wide Support**: All screens support dark mode

### ✅ State Management
- **Redux Toolkit**: Modern Redux with Redux Toolkit
- **Slices**: Organized state slices for:
  - Authentication (authSlice)
  - Favorites (favoritesSlice)
  - Theme (themeSlice)
- **TypeScript Support**: Full TypeScript types for all state

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

**TMDB API Key (Required for Movies):**
1. Visit [The Movie Database](https://www.themoviedb.org/)
2. Create a free account
3. Go to Settings > API
4. Request an API key (it's free!)
5. Choose one of the following methods:

**Option 1: Environment Variable (Recommended)**
Create a `.env` file in the root directory:
```
EXPO_PUBLIC_TMDB_API_KEY=your_actual_api_key_here
```

Then install the dotenv package:
```bash
npm install dotenv
```

**Option 2: Direct Configuration**
Open `config/api.ts` and replace `YOUR_TMDB_API_KEY_HERE` with your actual API key:

```typescript
// config/api.ts
export const TMDB_API_KEY = "your_actual_api_key_here";
```

**DummyJSON API (No Key Required):**
- The app uses DummyJSON for authentication, which doesn't require an API key

### 3. Start the App

```bash
npx expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your device

## Project Structure

```
├── app/
│   ├── (auth)/          # Authentication screens
│   │   ├── signin.tsx   # Login screen
│   │   └── signup.tsx   # Registration screen
│   ├── (tabs)/          # Tab navigation screens
│   │   ├── home.tsx     # Home screen with movie list
│   │   ├── favorite.tsx # Favorites screen
│   │   └── details.tsx  # Movie details screen
│   ├── index.tsx        # Landing/redirect screen
│   └── _layout.tsx      # Root layout with Redux Provider
├── components/
│   └── ui/
│       ├── MovieCard.tsx    # Movie card component
│       └── ImageCard.tsx    # Legacy image card (kept for compatibility)
├── store/
│   ├── store.ts         # Redux store configuration
│   ├── hooks.ts         # Typed Redux hooks
│   └── slices/
│       ├── authSlice.ts      # Authentication state
│       ├── favoritesSlice.ts # Favorites state
│       └── themeSlice.ts     # Theme state
├── config/
│   └── api.ts           # API configuration
├── utils/
│   └── validation.ts    # Yup validation schemas
└── contexts/
    └── LikeContext.tsx  # Legacy like context (kept for compatibility)
```

## Key Technologies

- **Expo Router**: File-based routing
- **Redux Toolkit**: State management
- **AsyncStorage**: Persistent storage
- **Yup**: Form validation
- **react-native-feather**: Icon library
- **TypeScript**: Type safety
- **TMDB API**: Movie data
- **DummyJSON API**: User authentication

## Testing the App

### Test Credentials (DummyJSON)
You can use any of these test credentials from DummyJSON:
- Username: `kminchelle`
- Password: `0lelplR`

Or create a new account through the signup screen.

## Features Implementation Details

### Authentication Flow
1. User enters credentials
2. Yup validates the input
3. API call to DummyJSON
4. On success, token and user data stored in AsyncStorage
5. Redux state updated
6. User redirected to home screen

### Favorites Flow
1. User taps heart icon on any movie
2. Redux action dispatched
3. Movie added/removed from favorites array
4. AsyncStorage updated automatically
5. UI updates immediately

### Theme Flow
1. User taps theme toggle button
2. Redux action dispatched
3. Theme mode toggled
4. AsyncStorage updated
5. All screens update to new theme

## Best Practices Implemented

✅ **Feature-based commits**: Code organized by features
✅ **Proper validations**: Yup schemas for all forms
✅ **Decoupled code**: Modular components and slices
✅ **Testable structure**: Separated concerns
✅ **Industry standards**: TypeScript, Redux Toolkit, modern React patterns
✅ **Security**: Secure storage for tokens and user data

## Troubleshooting

### Movies not loading?
- Check your TMDB API key in `config/api.ts`
- Ensure you have an active internet connection
- Check the console for API errors

### Authentication not working?
- DummyJSON API might be temporarily unavailable
- Check network connectivity
- Verify credentials format

### Dark mode not persisting?
- Check AsyncStorage permissions
- Clear app data and restart

## License

This project is created for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!
