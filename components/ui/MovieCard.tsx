import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from "react-native";
import React from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import { Movie } from "@/store/slices/favoritesSlice";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";

const MovieCard = ({ movie }: { movie: Movie }) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.favorites);
  const theme = useAppSelector((state) => state.theme.mode);
  const isFavorite = favorites.some((fav) => fav.id === movie.id);
  const isDark = theme === "dark";

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(movie));
  };

  const handlePress = () => {
    router.push({
      pathname: "/(tabs)/details",
      params: { movieId: movie.id.toString() },
    });
  };

  const imageUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/900x1200?text=No+Image";

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "—";
  const statusLabel =
    new Date(movie.release_date).getFullYear() > new Date().getFullYear() - 1
      ? "New"
      : movie.vote_average > 7
      ? "Popular"
      : "Trending";

  const formatCount = (value: number) => {
    if (!value) return "0";
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
    return value.toString();
  };

  return (
    <TouchableOpacity style={styles.cardWrapper} onPress={handlePress} activeOpacity={0.92}>
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.imageBackground}
        imageStyle={styles.image}
      >
        <View style={styles.topRow}>
          <View style={styles.tagChip}>
            <Text style={styles.tagChipText}>{statusLabel}</Text>
          </View>

          <TouchableOpacity
            style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}
            onPress={handleToggleFavorite}
          >
            <Feather name="heart" size={18} color={isFavorite ? "#fff" : "#DE3163"} />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomOverlay}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>
          <Text style={styles.creator} numberOfLines={1}>
            creator{" "}
            <Text style={styles.creatorName}>{movie.original_title || "Unknown Creator"}</Text>
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.metaRow}>
        <View style={styles.statChip}>
          <Feather name="download" size={16} color="#DE3163" />
          <Text style={styles.statText}>{formatCount(movie.vote_count)}</Text>
        </View>
        <View style={styles.statChip}>
          <Feather name="smile" size={16} color="#DE3163" />
          <Text style={styles.statText}>{movie.vote_average.toFixed(1)} / 10</Text>
        </View>
        <View style={styles.statChip}>
          <Feather name="calendar" size={16} color="#DE3163" />
          <Text style={styles.statText}>{releaseYear}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  imageBackground: {
    height: 320,
    borderRadius: 32,
    overflow: "hidden",
  },
  image: {
    borderRadius: 32,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  tagChip: {
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  tagChipText: {
    fontFamily: "SpaceMono",
    fontWeight: "600",
    color: "#DE3163",
    fontSize: 12,
  },
  favoriteButton: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 10,
    borderRadius: 999,
  },
  favoriteButtonActive: {
    backgroundColor: "#DE3163",
  },
  bottomOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#fff",
    fontFamily: "SpaceMono",
  },
  creator: {
    marginTop: 6,
    color: "#f5f5f5",
    fontFamily: "SpaceMono",
    fontSize: 13,
  },
  creatorName: {
    color: "#fff",
    fontWeight: "600",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  statText: {
    fontFamily: "SpaceMono",
    color: "#1f1f1f",
    fontSize: 13,
  },
});

export default MovieCard;

