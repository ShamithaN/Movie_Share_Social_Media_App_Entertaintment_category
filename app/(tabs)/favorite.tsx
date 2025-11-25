import React, { useEffect } from "react";
import {
  Image,
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  View,
  TouchableOpacity,
} from "react-native";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { loadFavorites } from "@/store/slices/favoritesSlice";
import MovieCard from "@/components/ui/MovieCard";
import { Feather } from '@expo/vector-icons';
import { router } from "expo-router";

const favorite = () => {
  const { favorites, isLoading } = useAppSelector((state) => state.favorites);
  const theme = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  const isDark = theme === "dark";
  const containerStyle = [styles.container, isDark && styles.containerDark];
  const headerStyle = [styles.header, isDark && styles.headerDark];
  const textStyle = [styles.welcomeText, isDark && styles.textDark];

  return (
    <SafeAreaView style={containerStyle}>
      <View style={headerStyle}>
        <Image
          style={styles.logo}
          source={require("../../assets/images/logo.png")}
        />
        <View style={styles.greetingContainer}>
          <Text style={textStyle}>My Favorites</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, isDark && styles.textDark]}>
              Loading favorites...
            </Text>
          </View>
        ) : favorites.length > 0 ? (
          <View style={styles.moviesContainer}>
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Feather name="heart" size={64} color={isDark ? "#666" : "#999"} />
            <Text style={[styles.emptyText, isDark && styles.textDark]}>
              No favorites yet
            </Text>
            <Text style={[styles.emptySubtext, isDark && styles.textSecondary]}>
              Start adding movies to your favorites!
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => router.push("/(tabs)/home")}
            >
              <Text style={styles.browseButtonText}>Browse Movies</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    fontFamily: "SpaceMono",
    marginTop: 25,
  },
  containerDark: {
    backgroundColor: "#1a1a1a",
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  headerDark: {
    backgroundColor: "#2a2a2a",
  },
  logo: {
    height: 40,
    width: 40,
    marginRight: 12,
  },
  greetingContainer: {
    flex: 1,
  },
  welcomeText: {
    color: "black",
    fontFamily: "SpaceMono",
    fontSize: 25,
    fontWeight: "600",
  },
  scrollContent: {
    paddingBottom: 100,
  },
  moviesContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
    paddingHorizontal: 32,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: "600",
    color: "#666",
    fontFamily: "SpaceMono",
    textAlign: "center",
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: "#999",
    fontFamily: "SpaceMono",
    textAlign: "center",
  },
  browseButton: {
    marginTop: 24,
    backgroundColor: "#DE3163",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  browseButtonText: {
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

export default favorite;
