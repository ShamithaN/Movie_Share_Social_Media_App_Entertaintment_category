import React from "react";
import { Tabs } from "expo-router";
import { LikeProvider } from "@/contexts/LikeContext";
import { Feather } from '@expo/vector-icons';
import { useAppSelector } from "@/store/hooks";

const TabLayout = () => {
  const theme = useAppSelector((state) => state.theme.mode);
  const isDark = theme === "dark";

  return (
    <LikeProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#DE3163",
          tabBarInactiveTintColor: isDark ? "#666" : "#CDCDE0",
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: isDark ? "#2a2a2a" : "#FFFFFF",
            borderTopWidth: 0,
            borderRadius: 24,
            height: 60,
            elevation: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            position: "absolute",
            width: "80%",
            alignSelf: "center",
            marginBottom: 10,
            marginLeft: 40,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <Feather name="home" size={24} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="favorite"
          options={{
            title: "Favorites",
            headerShown: false,
            tabBarIcon: ({ color }) => (
              <Feather name="heart" size={24} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="details"
          options={{
            href: null, // Hide from tab bar
            headerShown: false,
          }}
        />
      </Tabs>
    </LikeProvider>
  );
};


export default TabLayout;
