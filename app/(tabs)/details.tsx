import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import { Movie } from "@/store/slices/favoritesSlice";
import { Feather } from '@expo/vector-icons';

import { TMDB_API_KEY, TMDB_BASE_URL } from "@/config/api";

const { width } = Dimensions.get("window");

const Details = () => {
  const { movieId } = useLocalSearchParams<{ movieId: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.favorites);
  const theme = useAppSelector((state) => state.theme.mode);

  const isFavorite = movie ? favorites.some((fav) => fav.id === movie.id) : false;
  const isDark = theme === "dark";

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  const fetchMovieDetails = async () => {
    try {
      // Check if API key is configured
      if (TMDB_API_KEY === "YOUR_TMDB_API_KEY_HERE" || !TMDB_API_KEY) {
        setLoading(false);
        return;
      }

      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}`
      );
      const data = await response.json();
      
      if (data.success === false) {
        // TMDB API error response
        console.error("API Error:", data.status_message);
        setMovie(null);
      } else {
        setMovie(data);
      }
    } catch (error) {
      console.error("Error fetching movie details:", error);
      setMovie(null);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = () => {
    if (movie) {
      dispatch(toggleFavorite(movie));
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#DE3163" />
          <Text style={[styles.loadingText, isDark && styles.textDark]}>
            Loading...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!movie) {
    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
        <View style={styles.errorContainer}>
          <Feather name="alert-circle" size={64} color="#DE3163" />
          <Text style={[styles.errorText, isDark && styles.textDark]}>
            Movie not found
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const imageUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/1280x720?text=No+Image";

  const status =
    new Date(movie.release_date).getFullYear() > new Date().getFullYear() - 1
      ? "New"
      : movie.vote_average > 7
      ? "Popular"
      : "Active";

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButtonHeader}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={24} color={isDark ? "#fff" : "#000"} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.favoriteButtonHeader}
            onPress={handleToggleFavorite}
          >
            <Feather
              name="heart"
              size={24}
              color={isFavorite ? "#DE3163" : isDark ? "#666" : "#999"}
            />
          </TouchableOpacity>
        </View>

        <Image
          source={{ uri: imageUrl }}
          style={styles.backdrop}
          resizeMode="cover"
        />

        <View style={[styles.content, isDark && styles.contentDark]}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, isDark && styles.textDark]} numberOfLines={2}>
              {movie.title}
            </Text>
            <View style={[styles.statusBadge, isDark && styles.statusBadgeDark]}>
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Feather name="star" size={20} color="#FFD700" />
              <Text style={[styles.rating, isDark && styles.textDark]}>
                {movie.vote_average.toFixed(1)} / 10
              </Text>
            </View>
            <Text style={[styles.metaText, isDark && styles.textSecondary]}>
              {new Date(movie.release_date).getFullYear()}
            </Text>
            <Text style={[styles.metaText, isDark && styles.textSecondary]}>
              {movie.vote_count} votes
            </Text>
          </View>

          <Text style={[styles.overview, isDark && styles.textDark]}>
            {movie.overview}
          </Text>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Feather name="trending-up" size={20} color="#DE3163" />
              <Text style={[styles.statLabel, isDark && styles.textSecondary]}>
                Popularity
              </Text>
              <Text style={[styles.statValue, isDark && styles.textDark]}>
                {movie.popularity.toFixed(0)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Feather name="calendar" size={20} color="#DE3163" />
              <Text style={[styles.statLabel, isDark && styles.textSecondary]}>
                Release Date
              </Text>
              <Text style={[styles.statValue, isDark && styles.textDark]}>
                {new Date(movie.release_date).toLocaleDateString()}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  containerDark: {
    backgroundColor: "#1a1a1a",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    zIndex: 10,
  },
  backButtonHeader: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: 8,
  },
  favoriteButtonHeader: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: 8,
  },
  backdrop: {
    width: width,
    height: width * 0.5625, // 16:9 aspect ratio
    backgroundColor: "#f0f0f0",
  },
  content: {
    padding: 16,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
  },
  contentDark: {
    backgroundColor: "#2a2a2a",
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "SpaceMono",
    marginRight: 12,
  },
  statusBadge: {
    backgroundColor: "#DE3163",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusBadgeDark: {
    backgroundColor: "#DE3163",
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "SpaceMono",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    fontFamily: "SpaceMono",
  },
  metaText: {
    fontSize: 14,
    color: "#666",
    fontFamily: "SpaceMono",
  },
  overview: {
    fontSize: 16,
    lineHeight: 24,
    color: "#000",
    fontFamily: "SpaceMono",
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  statItem: {
    alignItems: "center",
    gap: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    fontFamily: "SpaceMono",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    fontFamily: "SpaceMono",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
    fontFamily: "SpaceMono",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    fontFamily: "SpaceMono",
  },
  backButton: {
    marginTop: 24,
    backgroundColor: "#DE3163",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "SpaceMono",
  },
  textDark: {
    color: "#fff",
  },
  textSecondary: {
    color: "#aaa",
  },
});

export default Details;

