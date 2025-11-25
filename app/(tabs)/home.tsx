import MovieCard from "@/components/ui/MovieCard";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logoutUser } from "@/store/slices/authSlice";
import { toggleTheme } from "@/store/slices/themeSlice";
import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Movie } from "@/store/slices/favoritesSlice";
import { router } from "expo-router";
import { TMDB_API_KEY, TMDB_BASE_URL } from "@/config/api";
import { Feather } from "@expo/vector-icons";

const home = () => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const favorites = useAppSelector((state) => state.favorites.favorites);
  const theme = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/(auth)/signin");
      return;
    }
    fetchMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const fetchMovies = async (term?: string) => {
    setLoading(true);
    setError(null);
    const normalizedInput =
      term !== undefined ? term.trim() : searchTerm.trim();
    const query = normalizedInput.length > 0 ? normalizedInput : "popular";
    const isApiConfigured = TMDB_API_KEY && TMDB_API_KEY !== "YOUR_TMDB_API_KEY_HERE";

    try {
      if (!isApiConfigured) {
        setError(
          "TMDB API key not configured. Add EXPO_PUBLIC_TMDB_API_KEY or edit config/api.ts for live content."
        );
        setMovies([]);
        return;
      }
      const url =
        query.toLowerCase() === "popular"
          ? `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`
          : `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(
              query
            )}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.success === false) {
        setError(data.status_message || "Failed to fetch movies. Please check your API key.");
        setMovies([]);
      } else if (data.results && Array.isArray(data.results)) {
        setMovies(data.results);
        setError(null);
      } else {
        setError("Unexpected response from API");
        setMovies([]);
      }
    } catch (err: any) {
      console.error("Error fetching movies:", err);
      setError(err.message || "Failed to fetch movies. Please check your internet connection.");
      setMovies([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMovies(searchTerm);
  };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    router.replace("/(auth)/signin");
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleSearchSubmit = () => {
    setActiveFilter(null);
    fetchMovies(searchTerm);
  };

  const handleQuickFilter = (keyword: string) => {
    setSearchTerm(keyword);
    setActiveFilter(keyword);
    fetchMovies(keyword);
  };

  const isDark = theme === "dark";
  const containerStyle = [styles.container, isDark && styles.containerDark];
  const inputStyle = [styles.input, isDark && styles.inputDark];
  const quickFilters = useMemo(() => ["Nature", "Dream", "City", "Adventure", "Retro"], []);

  if (!isAuthenticated) {
    return null;
  }

  const renderHeader = () => (
    <>
      <View style={[styles.header, isDark && styles.headerDark]}>
        <View style={styles.profileRow}>
          <Image style={styles.logo} source={require("../../assets/images/logo.png")} />
          <View style={styles.greetingContainer}>
            <Text style={[styles.dearText, isDark && styles.textDark]}>
              Dear {user?.firstName || user?.username || "Explorer"}
            </Text>
            <Text style={[styles.welcomeText, isDark && styles.textDark]}>
              Welcome to MeowLens
            </Text>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={handleToggleTheme} style={styles.roundButton}>
                <Feather name={isDark ? "sun" : "moon"} size={20} color={isDark ? "#FFD700" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleLogout} style={styles.roundButton}>
                <Feather name="log-out" size={20} color="#DE3163" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.favoriteBadge}
          onPress={() => router.push("/(tabs)/favorite")}
        >
          <Feather name="heart" size={16} color="#fff" />
          <Text style={styles.badgeText}>{favorites.length}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Feather
            name="search"
            size={18}
            color={isDark ? "#999" : "#666"}
            style={styles.searchIcon}
          />
          <TextInput
            style={inputStyle}
            placeholder="Nature"
            placeholderTextColor={isDark ? "#999" : "#888"}
            value={searchTerm}
            onChangeText={(text) => setSearchTerm(text)}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
          />
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearchSubmit}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {quickFilters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              activeFilter === filter && styles.filterChipActive,
              isDark && styles.filterChipDark,
            ]}
            onPress={() => handleQuickFilter(filter)}
          >
            <Text
              style={[
                styles.filterChipText,
                activeFilter === filter && styles.filterChipTextActive,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={containerStyle}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard movie={item} />}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={() =>
          !loading && !error ? (
            <View style={styles.emptyContainer}>
              <Feather name="film" size={64} color={isDark ? "#666" : "#999"} />
              <Text style={[styles.emptyText, isDark && styles.textDark]}>No results found</Text>
              <Text style={[styles.emptySubtext, isDark && styles.textSecondary]}>
                Try another keyword or tap a quick filter
              </Text>
            </View>
          ) : null
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListFooterComponent={() => {
          if (loading) {
            return (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#DE3163" />
                <Text style={[styles.loadingText, isDark && styles.textDark]}>
                  Searching the gallery...
                </Text>
              </View>
            );
          }
          if (error) {
            return (
              <View style={styles.infoContainer}>
                <Feather name="alert-circle" size={28} color="#DE3163" />
                <Text style={[styles.infoText, isDark && styles.textDark]}>{error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={() => fetchMovies()}>
                  <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
              </View>
            );
          }
          return null;
        }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingTop: 8,
  },
  containerDark: {
    backgroundColor: "#1a1a1a",
  },
  header: {
    backgroundColor: "#fff",
    borderRadius: 32,
    marginHorizontal: 16,
    padding: 18,
    marginTop: 8,
  },
  headerDark: {
    backgroundColor: "#2a2a2a",
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logo: {
    height: 46,
    width: 46,
    borderRadius: 14,
  },
  greetingContainer: {
    flex: 1,
  },
  dearText: {
    color: "#555",
    fontFamily: "SpaceMono",
    fontSize: 15,
  },
  welcomeText: {
    color: "#111",
    fontFamily: "SpaceMono",
    fontSize: 20,
    fontWeight: "600",
  },
  favoriteBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#DE3163",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    gap: 6,
    alignSelf: "flex-start",
    marginTop: 12,
  },
  badgeText: {
    color: "#fff",
    fontFamily: "SpaceMono",
    fontWeight: "600",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
    marginRight: 16,
    gap: 10,
  },
  roundButton: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginTop: 18,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: 14,
    zIndex: 1,
  },
  input: {
    height: 54,
    borderWidth: 2,
    borderColor: "#DE3163",
    borderRadius: 50,
    paddingHorizontal: 44,
    width: "100%",
    fontFamily: "SpaceMono",
    backgroundColor: "#fff",
    color: "#000",
    fontSize: 16,
  },
  inputDark: {
    backgroundColor: "#2a2a2a",
    borderColor: "#DE3163",
    color: "#fff",
  },
  searchButton: {
    backgroundColor: "#DE3163",
    marginTop: 14,
    alignSelf: "flex-end",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 999,
  },
  searchButtonText: {
    color: "#fff",
    fontFamily: "SpaceMono",
    fontWeight: "600",
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 18,
    marginBottom: 10,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f0d5de",
  },
  filterChipActive: {
    backgroundColor: "#DE3163",
    borderColor: "#DE3163",
  },
  filterChipDark: {
    backgroundColor: "#2a2a2a",
    borderColor: "#444",
  },
  filterChipText: {
    fontFamily: "SpaceMono",
    color: "#777",
  },
  filterChipTextActive: {
    color: "#fff",
  },
  listContent: {
    paddingBottom: 120,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
    fontFamily: "SpaceMono",
  },
  infoContainer: {
    marginTop: 20,
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 24,
    backgroundColor: "rgba(222,49,99,0.08)",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontFamily: "SpaceMono",
    textAlign: "center",
    color: "#333",
    fontSize: 14,
  },
  infoSubtext: {
    fontFamily: "SpaceMono",
    color: "#666",
    fontSize: 13,
    textAlign: "center",
  },
  emptyContainer: {
    paddingVertical: 80,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    fontFamily: "SpaceMono",
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: "#999",
    fontFamily: "SpaceMono",
    textAlign: "center",
  },
  textDark: {
    color: "#fff",
  },
  textSecondary: {
    color: "#aaa",
  },
  retryButton: {
    marginTop: 24,
    backgroundColor: "#DE3163",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "SpaceMono",
  },
});

export default home;