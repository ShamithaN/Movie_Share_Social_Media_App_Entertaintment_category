import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { useAppSelector } from "@/store/hooks";
import { loadAuthState } from "@/store/slices/authSlice";
import { loadFavorites } from "@/store/slices/favoritesSlice";
import { loadTheme, setTheme } from "@/store/slices/themeSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useAppSelector((state) => state.theme.mode);
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/AovelSansRounded-rdDL.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      // Load theme
      loadTheme().then((savedTheme) => {
        dispatch(setTheme(savedTheme));
      });
      dispatch(loadAuthState());
      dispatch(loadFavorites());
      SplashScreen.hideAsync();
    }
  }, [loaded, dispatch]);

  if (!loaded) {
    return null;
  }

  const navigationTheme = theme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider value={navigationTheme}>
      <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
