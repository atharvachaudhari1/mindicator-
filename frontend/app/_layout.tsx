// frontend/app/_layout.tsx
import { AuthProvider } from "../context/AuthContext";
import { LanguageProvider } from "../context/LanguageContext";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { startBackgroundSync } from "../services/offlineSync";

export default function RootLayout() {
  useEffect(() => {
    startBackgroundSync();
  }, []);

  return (
    <View style={styles.root}>
      <AuthProvider>
        <LanguageProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </LanguageProvider>
      </AuthProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    // Fix blank screen on web: ensure root has height
    ...(Platform.OS === "web" && { minHeight: "100vh" }),
  },
});

